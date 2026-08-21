import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, CheckCircle2, AlertTriangle, Send } from 'lucide-react';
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
    setResult("TRANSMITTING...");
    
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
      className="scroll-mt-16 border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20"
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
            Have an autonomous agent architecture, RAG system, or engineering role to discuss? Reach out below.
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
                NAME
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-sm text-[#e8e8e8] transition-colors placeholder:text-[#666] focus:border-[#00e6ff] focus:outline-none focus:ring-1 focus:ring-[#00e6ff]"
                placeholder="Enter your name"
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
                EMAIL
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-sm text-[#e8e8e8] transition-colors placeholder:text-[#666] focus:border-[#00e6ff] focus:outline-none focus:ring-1 focus:ring-[#00e6ff]"
                placeholder="Enter your email"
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
                MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full resize-none border border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-sm text-[#e8e8e8] transition-colors placeholder:text-[#666] focus:border-[#00e6ff] focus:outline-none focus:ring-1 focus:ring-[#00e6ff]"
                placeholder="Describe project requirements or opportunity..."
              />
            </motion.div>

            {/* Result Message */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center gap-2 border p-3 font-mono text-xs ${
                  result.includes('success') || result.includes('sent successfully')
                    ? 'border-green-500/30 bg-green-500/10 text-green-400'
                    : result.includes('TRANSMITTING')
                    ? 'border-[#00e6ff]/30 bg-[#00e6ff]/10 text-[#00e6ff]'
                    : 'border-red-500/30 bg-red-500/10 text-red-400'
                }`}
              >
                {result.includes('success') ? (
                  <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                ) : result.includes('TRANSMITTING') ? (
                  <Loader2 className="h-4 w-4 text-[#00e6ff] animate-spin flex-shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0" />
                )}
                <span>{result}</span>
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
                className="flex w-full items-center justify-center gap-2 border border-[#00e6ff] bg-[#00e6ff]/10 px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#00e6ff] transition-all hover:bg-[#00e6ff]/20 hover:shadow-[0_0_20px_rgba(0,230,255,0.25)] disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
