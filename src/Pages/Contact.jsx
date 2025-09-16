import React, { useState } from "react";


export default function ResponsiveContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) err.email = "Enter a valid email";
    if (!form.message.trim()) err.message = "Message is required";
    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    // Simulated submit (replace with real API call)
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 4000);
    }, 900);
  }

  return (
    <div className="min-h-screen mt-20 bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left - Contact card */}
        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-slate-600">Have a question or want to work together? Fill the form and I'll get back to you within 24-48 hours.</p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75C2.25 5.231 3.481 4 5 4h14c1.519 0 2.75 1.231 2.75 2.75v10.5C21.75 19.769 20.519 21 19 21H5c-1.519 0-2.75-1.231-2.75-2.75V6.75z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.125l8.5 5.375L20 7.125" />
              </svg>
              <div>
                <div className="text-sm text-slate-500">Email</div>
                <a href="mailto:hello@example.com" className="text-slate-800 font-medium">Rockyyadav2006@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75C2.25 5.231 3.481 4 5 4h14c1.519 0 2.75 1.231 2.75 2.75v10.5C21.75 19.769 20.519 21 19 21H5c-1.519 0-2.75-1.231-2.75-2.75V6.75z" />
              </svg>
              <div>
                <div className="text-sm text-slate-500">Phone</div>
                <a href="tel:+911234567890" className="text-slate-800 font-medium">+91 9511574667</a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5s-3 1.343-3 3 1.343 3 3 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.341A8 8 0 1 0 4.572 8.659 8 8 0 0 0 19.428 15.34z" />
              </svg>
              <div>
                <div className="text-sm text-slate-500">Office</div>
                <div className="text-slate-800 font-medium">Jaipur, India</div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Name</label>
                <input name="name" value={form.name} onChange={handleChange} className={`mt-1 block w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-offset-1 ${errors.name ? 'border-rose-400' : 'border-slate-200'}`} />
                {errors.name && <p className="text-rose-600 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Email</label>
                <input name="email" value={form.email} onChange={handleChange} className={`mt-1 block w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-offset-1 ${errors.email ? 'border-rose-400' : 'border-slate-200'}`} />
                {errors.email && <p className="text-rose-600 text-sm mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Subject</label>
              <input name="subject" value={form.subject} onChange={handleChange} className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-offset-1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={5} className={`mt-1 block w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-offset-1 ${errors.message ? 'border-rose-400' : 'border-slate-200'}`} />
              {errors.message && <p className="text-rose-600 text-sm mt-1">{errors.message}</p>}
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="inline-flex items-center justify-center rounded-2xl px-5 py-2.5 bg-slate-900 text-white font-medium shadow hover:opacity-95">
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && <div className="text-sm text-emerald-600">Message sent. Thank you!</div>}
            </div>
          </form>

          <div className="mt-6 text-sm text-slate-500">Prefer email? <a href="mailto:hello@example.com" className="underline">hello@example.com</a></div>
        </div>

        {/* Right - Map + social */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden h-72 sm:h-96">
            {/* Replace src with your map link or embed code */}
            <iframe
              title="office-map"
              className="w-full h-full border-0"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d216480.2199343925!2d75.6257468!3d26.8851151!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e1!3m2!1sen!2sin!4v1758003852403!5m2!1sen!2sin"
              loading="lazy"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
            <h3 className="text-lg font-semibold">Follow</h3>
            <p className="mt-2 text-sm text-slate-600">Find us on social media</p>

            <div className="mt-4 flex gap-4 items-center">
              <a href="#" aria-label="Twitter" className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.92c-.62.28-1.28.48-1.97.57a3.44 3.44 0 0 0 1.51-1.9c-.66.39-1.4.67-2.18.82A3.43 3.43 0 0 0 11.5 8.5c0 .27.03.54.09.79-2.85-.14-5.38-1.51-7.07-3.58-.3.5-.47 1.08-.47 1.7 0 1.17.6 2.2 1.52 2.81-.56-.02-1.09-.17-1.55-.43v.04c0 1.64 1.17 3.01 2.72 3.32-.28.08-.57.12-.87.12-.21 0-.42-.02-.62-.06.42 1.3 1.66 2.24 3.12 2.27A6.89 6.89 0 0 1 3 19.55 9.7 9.7 0 0 0 8.33 21c5.58 0 8.63-4.62 8.63-8.63v-.39c.6-.43 1.12-.97 1.54-1.59-.54.24-1.12.41-1.72.48z"/></svg>
                <span className="text-sm font-medium">Twitter</span>
              </a>

              <a href="#" aria-label="LinkedIn" className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.9 6 2.49 6S0 4.88 0 3.5 1.08 1 2.49 1 4.98 2.12 4.98 3.5zM0 8.98h4.98V24H0V8.98zM7.49 8.98H12v2.08c.64-1.2 2.12-2.46 4.36-2.46C22.79 8.6 24 11.01 24 15.13V24h-4.98v-7.06c0-1.68-.03-3.84-2.34-3.84-2.35 0-2.71 1.83-2.71 3.72V24H7.49V8.98z"/></svg>
                <span className="text-sm font-medium">LinkedIn</span>
              </a>

              <a href="#" aria-label="GitHub" className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.73 1.26 3.4.96.11-.75.41-1.26.75-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 2.9-.39c.98.01 1.97.13 2.9.39 2.2-1.5 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.67.42.36.8 1.07.8 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
                <span className="text-sm font-medium">GitHub</span>
              </a>
              
            </div>

            <div className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} Your Company. All rights reserved.</div>
          </div>
        </div>
      </div>
  
      
    </div>
  );
}
