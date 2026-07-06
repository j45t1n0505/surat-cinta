import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function LoveLetter() {
  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="letter-container">
      <motion.div
        className="letter-card"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Margin line paper effect */}
        <div className="letter-margin" aria-hidden="true" />

        <div className="letter-content">
          {/* Date */}
          <motion.div
            className="letter-date"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {today}
          </motion.div>

          {/* Salutation */}
          <motion.div
            className="letter-salutation"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Kepada Belahan Hatiku,
          </motion.div>

          {/* Body */}
          <motion.div
            className="letter-body"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={itemVariants}>
              Di setiap pagi yang ku jalani, nama{' '}
              <span className="letter-highlight">kamulah</span> yang pertama
              terlintas di benakku — secepat sinar mentari menyapa bumi, sehangat
              kopi pertama yang mengalir lembut di tenggorokan.
            </motion.p>

            <motion.p variants={itemVariants}>
              Aku ingin kamu tahu, bahwa setiap tawa kecilmu adalah{' '}
              <span className="letter-highlight">melodi terbaik</span> yang pernah
              kudengar. Setiap senyummu adalah puisi yang tak pernah habis
              kunikmati. Dan setiap tatapanmu? Oh, itu adalah rumah tempat
              hatiku selalu ingin pulang.
            </motion.p>

            <div className="letter-hearts-row">
              {['❤️', '💕', '❤️'].map((h, i) => (
                <span key={i} className="letter-heart" style={{ animationDelay: `${i * 0.2}s` }}>
                  {h}
                </span>
              ))}
            </div>

            <motion.p variants={itemVariants}>
              Bersamamu, hari-hari yang biasa terasa luar biasa. Bersamamu,
              langit terasa lebih biru dan bunga-bunga terasa lebih harum.
              Kamu adalah{' '}
              <span className="letter-highlight">alasan terbaiku</span> untuk
              selalu tersenyum, bahkan di hari-hari yang paling kelabu sekalipun.
            </motion.p>

            <motion.p variants={itemVariants}>
              Cintaku untukmu bukan sekadar kata-kata. Ia adalah{' '}
              <span className="letter-highlight">janji yang ku ucapkan</span>{' '}
              dalam diam di setiap detak jantungku. Ia adalah pilihan yang ku
              buat setiap hari — untuk mencintaimu lebih dalam dari hari sebelumnya.
            </motion.p>

            <motion.p variants={itemVariants}>
              Maka terimalah surat kecil ini sebagai sepotong hatiku yang ingin
              selalu dekat denganmu. Selamanya dan seterusnya, kamu adalah{' '}
              <span className="letter-highlight">cinta terbesar</span> dalam
              hidupku. 🌸
            </motion.p>
          </motion.div>

          {/* Closing */}
          <motion.div
            className="letter-closing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p className="letter-closing-text">Dengan segenap cintaku,</p>
            <p className="letter-signature">~ Sayangmu 💌</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}