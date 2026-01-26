 

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with us',
}

const ContactPage = () => {
  return (
    <>
    

      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-xl bg-white shadow-lg rounded-xl p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Contact Us
          </h1>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Your message"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default ContactPage
