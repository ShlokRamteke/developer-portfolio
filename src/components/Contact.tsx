import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ENV } from '../utils/env';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [result, setResult] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setResult(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending....");
    
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const accessKey = ENV.ACCESS_KEY_FORM;
    if (!accessKey) {
      console.error("Access key is not defined");
      setResult("Error: Form configuration is missing");
      setIsSubmitting(false);
      return;
    }

    formData.append("access_key", accessKey);
    formData.append("from_name", name as string);
    formData.append("reply_to", email as string);
    formData.append("message", message as string);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
        (event.target as HTMLFormElement).reset();
      } else {
        console.error("Error", data);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setResult("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <motion.h2
            className="mb-2 font-mono text-2xl text-[#e8e8e8]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Contact Me
          </motion.h2>
          <motion.div
            className="h-[1px] bg-[#00e6ff]"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          <motion.p
            className="mt-4 text-sm text-[#b8b8b8] md:text-base"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
          </motion.p>
        </div>

        <motion.div
          className="mx-auto max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-4 border border-[#1a1a1a] bg-[#0f0f0f] p-6 md:p-8"
          >
            {/* Name Field */}
            <motion.div
              className="space-y-2 pt-1"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <label
                htmlFor="name"
                className="block text-sm font-mono text-[#888] mb-1"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-sm text-[#e8e8e8] transition-colors placeholder:text-[#666] focus:border-[#00e6ff] focus:outline-none focus:ring-1 focus:ring-[#00e6ff]"
                placeholder="  Enter your name"
              />
            </motion.div>

            {/* Email Field */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <label
                htmlFor="email"
                className="block text-sm font-mono text-[#888] mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-sm text-[#e8e8e8] transition-colors placeholder:text-[#666] focus:border-[#00e6ff] focus:outline-none focus:ring-1 focus:ring-[#00e6ff] placeholder:ml-2"
                placeholder="  Enter your email"
              />
            </motion.div>

            {/* Message Field */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <label
                htmlFor="message"
                className="block text-sm font-mono text-[#888] mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className="w-full resize-none border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-sm text-[#e8e8e8] transition-colors placeholder:text-[#666] focus:border-[#00e6ff] focus:outline-none focus:ring-1 focus:ring-[#00e6ff]"
                placeholder="  Enter your message"
              />
            </motion.div>

            {/* Result Message */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded border p-3 font-mono text-sm ${
                  result.includes('success') || result.includes('sent successfully')
                    ? 'border-green-500/30 bg-green-500/10 text-green-500'
                    : result.includes('Sending')
                    ? 'border-[#00e6ff]/30 bg-[#00e6ff]/10 text-[#00e6ff]'
                    : 'border-red-500/30 bg-red-500/10 text-red-500'
                }`}
              >
                {result}
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full border border-[#00e6ff] bg-[#00e6ff]/10 px-6 py-3 font-mono text-sm text-[#00e6ff] transition-colors hover:bg-[#00e6ff]/20 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
