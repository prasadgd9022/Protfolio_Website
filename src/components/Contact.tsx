import { useState } from 'react'

interface ContactInfo {
  name: string
  email: string
  phone: string
  location: string
}

interface SocialLink {
  platform: string
  url: string
  icon: string
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const contactInfo: ContactInfo = {
    name: 'Prasad Dharaskar',
    email: 'prasaddharaskar10@gmail.com',
    phone: '+91-9022697150',
    location: 'Hyderabad, Telangana - India'
  }

  const socialLinks: SocialLink[] = [
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/prasad-dharaskar-689828241/',
      icon: 'linkedin'
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/prasadgd9022/',
      icon: 'github'
    },
    {
      platform: 'LeetCode',
      url: 'https://leetcode.com/u/prasadgd/',
      icon: 'code'
    }
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (data.success) {
        setMessage({ type: 'success', text: '✅ Message sent successfully! I\'ll get back to you soon.' })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setMessage({ type: 'error', text: `❌ Error: ${data.error}` })
      }
    } catch (error) {
      setMessage({ type: 'error', text: '❌ Failed to send message. Please try again or contact me directly.' })
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        
        {/* Contact Information */}
        <div className="contact-info-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="info-item">
              <span className="info-label">📧 Email:</span>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </div>
            <div className="info-item">
              <span className="info-label">📱 Phone:</span>
              <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
            </div>
            <div className="info-item">
              <span className="info-label">📍 Location:</span>
              <span>{contactInfo.location}</span>
            </div>
            
            {/* Social Links */}
            <div className="social-links">
              <h4>Connect With Me</h4>
              <div className="links-grid">
                {socialLinks.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    {link.platform}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a Message</h3>
            
            {message && (
              <div className={`form-message ${message.type}`}>
                {message.text}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                disabled={loading}
              />
            </div>
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
