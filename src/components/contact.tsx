import { motion } from "framer-motion";
import {
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { toast } from "sonner";

import { EarthCanvas } from "./canvas";
import { PROFILE } from "../constants";
import { SectionWrapper } from "../hoc";
import {
  WEB3FORMS_ENDPOINT,
  isValidContactEmail,
  isValidContactMessage,
  isValidContactName,
  type ContactFormFields,
} from "../lib/contact";
import { styles } from "../styles";
import { slideIn } from "../utils/motion";

const FIELD_VALIDATORS: Record<keyof ContactFormFields, (value: string) => boolean> = {
  name: isValidContactName,
  email: isValidContactEmail,
  message: isValidContactMessage,
};

const EMPTY_FORM: ContactFormFields = { name: "", email: "", message: "" };
const NO_ERRORS = { name: false, email: false, message: false };

const inputClass =
  "bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-hidden border-none font-medium disabled:bg-tertiary/20 disabled:text-white/60";

const ContactForm = () => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const hasAttemptedSubmit = useRef(false);
  const [form, setForm] = useState<ContactFormFields>(EMPTY_FORM);
  const [botcheck, setBotcheck] = useState(false); // honeypot
  const [fieldErrors, setFieldErrors] = useState(NO_ERRORS);
  const [loading, setLoading] = useState(false);

  // Auto-grow the message box
  useLayoutEffect(() => {
    const el = messageRef.current;
    if (!el) return;

    el.style.overflowY = "hidden";
    el.style.height = "auto";

    const nextHeight = el.scrollHeight;
    const maxHeight = Number.parseFloat(getComputedStyle(el).maxHeight);

    if (Number.isFinite(maxHeight) && nextHeight >= maxHeight) {
      el.style.height = `${maxHeight}px`;
      el.style.overflowY = "auto";
      return;
    }

    el.style.height = `${nextHeight}px`;
  }, [form.message]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as keyof ContactFormFields;
    const value = e.target.value;

    setForm((prev) => ({ ...prev, [field]: value }));

    if (!hasAttemptedSubmit.current) return;

    const isInvalid = !FIELD_VALIDATORS[field](value);
    setFieldErrors((prev) =>
      prev[field] === isInvalid ? prev : { ...prev, [field]: isInvalid },
    );
  };

  const validateForm = () => {
    hasAttemptedSubmit.current = true;

    const nextErrors = {
      name: !isValidContactName(form.name),
      email: !isValidContactEmail(form.email),
      message: !isValidContactMessage(form.message),
    };

    setFieldErrors(nextErrors);
    return !nextErrors.name && !nextErrors.email && !nextErrors.message;
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setFieldErrors(NO_ERRORS);
    hasAttemptedSubmit.current = false;
  };

  // No access key configured -> open the visitor's email app instead
  const sendWithMailto = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n- ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    toast.info("Opening your email app...");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    // A bot filled in the hidden field: pretend it worked
    if (botcheck) {
      toast.success("Thanks for contacting me.");
      resetForm();
      return;
    }

    if (!accessKey) {
      sendWithMailto();
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New portfolio message from ${form.name.trim()}`,
          from_name: "Portfolio contact form",
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        toast.error(data?.message ?? "Something went wrong.");
        return;
      }

      toast.success("Thanks for contacting me. I'll get back to you soon!");
      resetForm();
    } catch (error) {
      console.error("[CONTACT_ERROR]: ", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-12 flex flex-col gap-8">
      {/* Honeypot: hidden from people, bots tend to tick it */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
      />

      <label htmlFor="name" className="flex flex-col">
        <span className="text-white font-medium mb-4">Your Name*</span>
        <input
          type="text"
          name="name"
          id="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          maxLength={200}
          disabled={loading}
          className={inputClass}
        />
        <span className={`text-red-400 mt-2 ${fieldErrors.name ? "" : "hidden"}`}>
          Please enter your name.
        </span>
      </label>

      <label htmlFor="email" className="flex flex-col">
        <span className="text-white font-medium mb-4">Your Email*</span>
        <input
          type="email"
          name="email"
          id="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@email.com"
          maxLength={100}
          disabled={loading}
          className={inputClass}
        />
        <span className={`text-red-400 mt-2 ${fieldErrors.email ? "" : "hidden"}`}>
          Please enter a valid email address.
        </span>
      </label>

      <label htmlFor="message" className="flex flex-col">
        <span className="text-white font-medium mb-4">Your Message*</span>
        <textarea
          ref={messageRef}
          rows={7}
          name="message"
          id="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Hello Asfak!"
          maxLength={500}
          disabled={loading}
          className={`${inputClass} resize-none overflow-hidden max-h-96`}
        />
        <span className={`text-red-400 mt-2 ${fieldErrors.message ? "" : "hidden"}`}>
          Your message should be 5 to 500 characters.
        </span>
      </label>

      <button
        type="submit"
        className="bg-tertiary py-3 px-8 outline-hidden w-fit text-white font-bold shadow-md shadow-primary rounded-xl disabled:bg-tertiary/20 disabled:text-white/60"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send"}
      </button>

      <p className="text-sm text-secondary">
        Or email me directly at{" "}
        <a href={`mailto:${PROFILE.email}`} className="text-white underline underline-offset-2">
          {PROFILE.email}
        </a>
      </p>
    </form>
  );
};

export const Contact = () => {
  return (
    <SectionWrapper idName="contact">
      <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
        >
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>

          <ContactForm />
        </motion.div>

        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className="xl:flex-1 xl:h-auto md:h-137.5 h-87.5"
        >
          <EarthCanvas />
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
