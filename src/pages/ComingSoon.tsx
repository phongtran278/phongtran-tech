import '../styles/coming-soon.css'

// Add future collaborators here using their local logo assets.
const clients = [
  { name: 'Vinhomes', logo: '/clients/vinhomes.png' },
]

export default function ComingSoon() {
  return (
    <main className="soon-page" lang="vi">
      <section className="soon-content" aria-labelledby="clients-heading">
        <h1 id="clients-heading" className="soon-title">
          Danh sách khách hàng tôi đã có cơ hội cộng tác
        </h1>
        <ul className="client-list" aria-label="Khách hàng">
          {clients.map(client => (
            <li className="client-logo" key={client.name}>
              <img src={client.logo} alt={client.name} width="440" height="204" />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
