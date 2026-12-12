'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { Section, reveal } from '@/components/ui/Section';
import { buttonPrimary, buttonSecondary } from '@/lib/ui';
import { cn } from '@/lib/utils';
import { LeetCodeIcon } from '@/components/ui/LeetCodeIcon';
import { EMAIL, GITHUB_URL, LEETCODE_URL, LINKEDIN_URL, LOCATION } from '@/content/contact';

const formSchema = z.object({
  name: z.string().trim().min(2, { message: 'Enter your name, at least 2 characters' }),
  email: z.string().trim().email({ message: 'Enter a valid email address' }),
  subject: z.string().trim().min(5, { message: 'Add a subject, at least 5 characters' }),
  message: z.string().trim().min(10, { message: 'Write a message, at least 10 characters' }),
});

type FormData = z.infer<typeof formSchema>;

const inputClass = (hasError: boolean) =>
  cn(
    'w-full rounded-control border bg-raised px-3 py-2.5 text-body text-fg placeholder:text-fg-3',
    'transition-colors duration-fast ease-out focus:outline-none focus-visible:outline-none focus:border-fg-2',
    hasError ? 'border-negative' : 'border-line'
  );

const CONTACT_ROWS = [
  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MapPin, label: 'Location', value: LOCATION },
  { icon: Github, label: 'GitHub', value: 'balaji-mallepalli', href: GITHUB_URL },
  { icon: Linkedin, label: 'LinkedIn', value: 'balaji-mallepalli', href: LINKEDIN_URL },
  { icon: LeetCodeIcon, label: 'LeetCode', value: 'balaji_5555', href: LEETCODE_URL },
];

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        reset();
      } else {
        const errData = await response.json();
        setErrorMessage(errData.message || 'The message was not sent. Try again, or email me directly.');
        setStatus('error');
      }
    } catch (err) {
      setErrorMessage('Could not reach the server. Check your connection and try again, or email me directly.');
      setStatus('error');
    }
  };

  return (
    <Section
      id={5}
      title="Contact"
      intro="Hiring for an AI/ML or full-stack role, or have a project in mind? Send a message or reach me directly."
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <motion.ul variants={reveal} className="border-t border-line lg:col-span-5">
          {CONTACT_ROWS.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="grid grid-cols-[18px_5.5rem_1fr] items-center gap-3 border-b border-line py-4">
              <Icon size={18} strokeWidth={1.5} className="text-fg-3" aria-hidden="true" />
              <span className="text-caption text-fg-3">{label}</span>
              {href ? (
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="min-w-0 break-words text-body text-fg transition-colors duration-fast hover:text-fg-2 [overflow-wrap:anywhere]"
                >
                  {value}
                </a>
              ) : (
                <span className="text-body text-fg">{value}</span>
              )}
            </li>
          ))}
        </motion.ul>

        <motion.div variants={reveal} className="lg:col-span-7">
          <div className="chamfer-card bg-card p-6 md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start py-8"
                  role="status"
                >
                  <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-control border border-line bg-raised text-positive">
                    <Check size={18} strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-title-sm font-semibold text-fg">Message sent</h3>
                  <p className="mt-2 max-w-sm text-body text-fg-2">
                    Thanks for writing. I&apos;ll reply to the email address you gave.
                  </p>
                  <button onClick={() => setStatus('idle')} className={cn(buttonSecondary, 'mt-8 h-10')}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" id="name" error={errors.name?.message}>
                      <input
                        {...register('name')}
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        className={inputClass(!!errors.name)}
                      />
                    </Field>
                    <Field label="Email" id="email" error={errors.email?.message}>
                      <input
                        {...register('email')}
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        className={inputClass(!!errors.email)}
                      />
                    </Field>
                  </div>

                  <Field label="Subject" id="subject" error={errors.subject?.message}>
                    <input
                      {...register('subject')}
                      id="subject"
                      type="text"
                      placeholder="Internship, full-time role or a project"
                      className={inputClass(!!errors.subject)}
                    />
                  </Field>

                  <Field label="Message" id="message" error={errors.message?.message}>
                    <textarea
                      {...register('message')}
                      id="message"
                      rows={6}
                      placeholder="Tell me about the role or project, and how I can help."
                      className={cn(inputClass(!!errors.message), 'resize-none')}
                    />
                  </Field>

                  {status === 'error' && (
                    <p className="rounded-control border border-[rgba(229,72,77,0.4)] bg-[rgba(229,72,77,0.1)] px-3 py-2.5 text-caption text-fg" role="alert">
                      {errorMessage}
                    </p>
                  )}

                  <button type="submit" disabled={status === 'submitting'} className={cn(buttonPrimary, 'w-full sm:w-auto')}>
                    {status === 'submitting' ? 'Sending…' : 'Send message'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-caption font-semibold text-fg-2">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-caption text-negative">{error}</p>}
    </div>
  );
}
