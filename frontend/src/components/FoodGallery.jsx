const popularFoods = [
  {
    name: 'Veg Biryani',
    tag: 'Most Shared',
    description: 'Fragrant spiced rice with vegetables & raita',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Idli Sambar',
    tag: 'Breakfast',
    description: 'Soft steamed idlis served with sambar & coconut chutney',
    image:
      'https://content.jdmagicbox.com/v2/comp/mumbai/k1/022pxx22.xx22.180901030317.w3k1/catalogue/narayanan-idly-vada-stall-kandivali-east-mumbai-restaurants-oj2n23i7kp.jpg',
  },
  {
    name: 'Masala Dosa',
    tag: 'Dinner',
    description: 'Crispy dosa with spiced potato filling, sambar & chutney',
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'South Indian Meals',
    tag: 'Full Meals',
    description: 'Steamed rice, sambar, rasam, curd, kootu & poriyal',
    image:'https://content.jdmagicbox.com/comp/sarangpur/r4/9999p7372.7372.220922204813.c5r4/catalogue/shree-balaji-bhojnalaya-sarangpur-sarangpur-bhojanalya-mbejojo40p.jpg',
  },
];

export default function FoodGallery({ onSelectFood }) {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Popular Foods</h2>
      <p style={styles.subheading}>
        Click any dish to quick-fill it in your donation form
      </p>

      <div style={styles.grid}>
        {popularFoods.map((food) => (
          <button
            key={food.name}
            type="button"
            onClick={() => onSelectFood?.(food.name)}
            style={styles.card}
          >
            <div style={styles.imageWrapper}>
              <img
                src={food.image}
                alt={food.name}
                style={styles.image}
                loading="lazy"
              />
              <span style={styles.badge}>{food.tag}</span>
            </div>

            <div style={styles.cardBody}>
              <p style={styles.title}>{food.name}</p>
              <p style={styles.desc}>{food.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    marginTop: '2rem',
    padding: '0 0.25rem',
  },
  heading: {
    textAlign: 'center',
    fontSize: '1.35rem',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '0.25rem',
  },
  subheading: {
    textAlign: 'center',
    fontSize: '0.875rem',
    color: '#64748b',
    marginBottom: '1.25rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.25rem',
  },
  card: {
    background: '#ffffff',
    borderRadius: '14px',
    overflow: 'hidden',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.06)',
    cursor: 'pointer',
    padding: 0,
    textAlign: 'left',
    fontFamily: 'inherit',
    width: '100%',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: '165px',
    overflow: 'hidden',
    background: '#f1f5f9',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  badge: {
    position: 'absolute',
    top: '10px',
    left: '10px',
    background: 'rgba(6, 78, 59, 0.88)',
    color: '#ecfdf5',
    fontSize: '0.72rem',
    fontWeight: 600,
    padding: '0.25rem 0.65rem',
    borderRadius: '999px',
  },
  cardBody: {
    padding: '0.9rem 1rem',
  },
  title: {
    margin: 0,
    fontSize: '1rem',
    fontWeight: 700,
    color: '#0f172a',
  },
  desc: {
    margin: '0.3rem 0 0 0',
    fontSize: '0.8rem',
    color: '#64748b',
    lineHeight: 1.4,
  },
};