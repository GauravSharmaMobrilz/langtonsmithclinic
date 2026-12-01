import React, { useState } from 'react'
import { useRouter } from '../context/RouterContext.jsx'
import Breadcrumbs from '../components/common/Breadcrumbs.jsx'
import Button from '../components/common/Button.jsx'
import { HANDBOOK, _PRICES, CONTACT } from '../data/siteContent.js'

export default function ShopPage({ concept = 'a' }) {
  const isConceptA = concept === 'a'
  const { navigate, openModal } = useRouter()
  const [selectedDownloads, setSelectedDownloads] = useState([])

  const bg = isConceptA ? '#F6F3ED' : '#FAFAF7'
  const heroBg = isConceptA ? '#FFFFFF' : '#1F303A'
  const cardBg = isConceptA ? '#FFFFFF' : '#EEF3F2'
  const borderColor = isConceptA ? '#E0DCD3' : '#14545A'
  const headingColor = isConceptA ? '#2F5147' : '#1F303A'
  const bodyColor = isConceptA ? '#303832' : '#303B40'
  const accentColor = isConceptA ? '#C58F75' : '#B99A62'

  const catalogItems = [
    {
      title: 'Bioresonance Full Clinical Health Test',
      category: 'Remote Clinical Testing',
      author: 'Langton Smith Clinic',
      desc: 'Complete 6-part biofeedback test via hair sample, written report within 7–10 working days, and 1-on-1 telephone consultation.',
      price: _PRICES.fullHealthTesting,
      actionText: 'Book / Health Form',
      onAction: () => openModal('health-form'),
    },
    {
      title: 'Psychotherapy and Counselling',
      // category: 'Authoritative Literature',
      author: 'Julie Langton Smith MSc',
      // desc: 'Comprehensive practical manual on bioresonance, CAM evolution, hair test analysis, and food elimination protocols.',
      price: 'Session fees are from £95',
      actionText: 'Enquire / Order Book',
      actionHref: `mailto:${CONTACT.email}?subject=Book%20Order:%20Food%20Sensitivity%20Testing`,
    },
    {
      title: 'Clinical Hypnotherapy',
      // category: 'Authoritative Literature',
      author: 'Julie Langton Smith MSc',
      // desc: 'Comprehensive practical manual on bioresonance, CAM evolution, hair test analysis, and food elimination protocols.',
      price: ' Session fees are from £95',
      actionText: 'Enquire / Order Book',
      actionHref: `mailto:${CONTACT.email}?subject=Book%20Order:%20Food%20Sensitivity%20Testing`,
    },
    {
      title: 'Food Sensitivity Testing Handbook',
      category: 'Authoritative Literature',
      author: 'Julie Langton Smith MSc',
      desc: 'Comprehensive practical manual on bioresonance, CAM evolution, hair test analysis, and food elimination protocols.',
      price: `${HANDBOOK.priceUK} (UK) / ${HANDBOOK.priceInternational} (Intl)`,
      actionText: 'Enquire / Order Book',
      actionHref: `mailto:${CONTACT.email}?subject=Book%20Order:%20Food%20Sensitivity%20Testing`,
    },
    {
      title: 'Bioresonance Practitioner Training — Part 1',
      category: 'Accredited Training Course',
      author: 'Bioresonance International',
      desc: '5 × 1-hour Zoom online sessions, foundational intensive covering biophysics, SCOPE device operation, and food intolerance scanning.',
      price: _PRICES.trainingPart1,
      actionText: 'Register Application',
      onAction: () => openModal('registration'),
    },
    {
      title: 'Bioresonance Practitioner Training — Part 2',
      category: 'Accredited Training Course',
      author: 'Bioresonance International',
      desc: 'Advanced 5 × 1-hour Zoom online sessions, covering pathogen profiling, remedy copying, remote broadcasting, and practice setup.',
      price: _PRICES.trainingPart2,
      actionText: 'Register Application',
      onAction: () => openModal('registration'),
    },
    {
      title: 'Practitioner Certification — Combined Bundle',
      category: 'Complete Certification  Pathway',
      author: 'Bioresonance International',
      desc: 'Full Part 1 + Part 2 curriculum with personal mentorship from Julie Langton Smith and supervised clinical case studies.',
      price: _PRICES.trainingCombined,
      actionText: 'Register Application',
      onAction: () => openModal('registration'),
    },
  ]

  const hypnotherapyDownloads = [
    {
      id: 'sleep-talk-lullaby',
      title: 'Sleep Talk Lullaby',
      desc: 'A hypnotherapy lullaby, a combination of talking and singing to bring about a deep harmony to help encourage regular sleep.',
    },
    {
      id: 'anxiety-panic-fears-phobias',
      title: 'Anxiety and Panic Attacks, Fears and Phobias',
      desc: 'A calming hypnotherapy session for those who experience anxiety and panic attacks, fears and phobias.',
    },
    {
      id: 'heart-disease-circulatory',
      title: 'Specialised Hypnotherapy for Heart Disease and Circulatory Problems',
      desc: 'A session to relax and communicate with the deeper unconscious mind.',
    },
    {
      id: 'symptoms-of-menopause',
      title: 'For the Symptoms of Menopause',
      desc: 'A session to relax and communicate with the deeper unconscious mind.',
    },
    {
      id: 'smoke-no-more',
      title: 'Smoke No More',
      desc: 'A clinical hypnotherapy session created to help you to stop smoking for good.',
    },
    {
      id: 'ibs-digestive-problems',
      title: 'For the Symptoms of Irritable Bowel Syndrome and other Digestive Problems',
      desc: 'A session to relax and communicate with the deeper unconscious mind.',
    },
    {
      id: 'peace-of-mind-terminal-illness',
      title: 'Peace of Mind in Terminal Illness',
      desc: 'A gentle session guiding the individual through processes to help them feel calm and helping to give ‘Peace of Mind’.',
    },
    {
      id: 'weight-loss-clinical-hypnotherapy',
      title: 'Weight Loss Clinical Hypnotherapy',
      desc: 'Professional audio session using subconscious suggestion to eliminate food cravings and support steady, joyful weight reduction.',
    },
    {
      id: 'turtle-with-two-hearts',
      title: 'The Turtle with Two Hearts',
      desc: 'A session to relax and communicate with the deeper unconscious mind.',
    },
  ]

  const toggleDownloadSelection = (title) => {
    setSelectedDownloads((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    )
  }

  const buildDownloadMailtoHref = (titles) => {
    const hasSelections = titles.length > 0
    const subject = hasSelections
      ? titles.length === 1
        ? `Hypnotherapy Audio Enquiry: ${titles[0]}`
        : `Hypnotherapy Audio Enquiry (${titles.length} Selected Titles)`
      : 'Hypnotherapy Audio Enquiry'

    const bodyLines = hasSelections
      ? [
          'Hello Julie,',
          '',
          `I would like to order / enquire about the following hypnotherapy audio download(s) (${_PRICES.hypnotherapyDownload} each):`,
          '',
          ...titles.map((title) => `- ${title}`),
          '',
          'Please issue an invoice for payment and let me know the next steps.',
          '',
          'Thank you,',
        ]
      : [
          'Hello Julie,',
          '',
          `I would like to enquire about ordering a hypnotherapy audio download (${_PRICES.hypnotherapyDownload} each).`,
          '',
          'Please let me know how to proceed with payment and download.',
          '',
          'Thank you,',
        ]

    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
  }

  return (
    <div style={{ background: bg, minHeight: '100vh', color: bodyColor }}>
      {/* Viewport-aware Hero */}
      <section
        style={{
          background: heroBg,
          borderBottom: `1px solid ${borderColor}`,
          padding: '48px 24px 64px',
          minHeight: '45vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <Breadcrumbs
            concept={concept}
            items={[{ label: 'Shop & Inquiry Catalog' }]}
          />

          <div style={{ maxWidth: '820px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: accentColor }}>
              Inquiry-Based Product Catalog 
            </span>
            <h1
              style={{
                fontFamily: isConceptA ? "'Cormorant Garamond', Georgia, serif" : "'Manrope', Inter, sans-serif",
                fontSize: isConceptA ? 'clamp(2.4rem, 5vw, 3.6rem)' : 'clamp(2.1rem, 4.5vw, 3.2rem)',
                fontWeight: isConceptA ? 600 : 800,
                color: isConceptA ? '#2F5147' : '#FAFAF7',
                lineHeight: 1.15,
                margin: '8px 0 20px',
              }}
            >
              Publications, Testing Services & Training Catalog
            </h1>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: isConceptA ? '#303832' : '#EEF3F2', margin: '0 0 24px' }}>
              Order authoritative publications, schedule remote health testing kits, and apply for accredited practitioner training.
            </p>

            {/* <div
              style={{
                background: isConceptA ? 'rgba(47,81,71,0.06)' : 'rgba(20,84,90,0.2)',
                border: `1px solid ${borderColor}`,
                borderRadius: '8px',
                padding: '12px 18px',
                fontSize: '13px',
                color: isConceptA ? '#2F5147' : '#A8CDC4',
                display: 'inline-block',
              }}
            >
              ℹ️ Direct merchant checkout is not offered. Orders are confirmed personally by Julie via email: <strong>{CONTACT.email}</strong>.
            </div> */}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {catalogItems.map((item, index) => (
            <div
              key={index}
              style={{
                background: cardBg,
                borderRadius: isConceptA ? '18px' : '10px',
                padding: '32px',
                border: `1px solid ${borderColor}`,
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: accentColor, marginBottom: '6px' }}>
                {item.category}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: headingColor, margin: '0 0 8px', minHeight: '46px' }}>
                {item.title}
              </h3>
              <div style={{ fontSize: '12.5px', color: '#777777', marginBottom: '14px' }}>
                By {item.author}
              </div>
              <p style={{ fontSize: '14px', lineHeight: 1.6, color: bodyColor, margin: '0 0 20px', flex: 1 }}>
                {item.desc}
              </p>

              <div
                style={{
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: isConceptA ? '#2F5147' : '#14545A',
                  fontFamily: isConceptA ? "'Cormorant Garamond', Georgia, serif" : "'Manrope', sans-serif",
                  marginBottom: '16px',
                }}
              >
                {item.price}
              </div>

              {item.onAction ? (
                <Button onClick={item.onAction} variant="primary" concept={concept}>
                  {item.actionText}
                </Button>
              ) : (
                <Button href={item.actionHref} variant="outline" concept={concept}>
                  {item.actionText}
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Hypnotherapy Downloads Section */}
        <div
          id="hypnotherapy-downloads"
          style={{
            marginTop: '64px',
            paddingTop: '48px',
            borderTop: `1px solid ${borderColor}`,
          }}
        >
          <div style={{ maxWidth: '780px', marginBottom: '28px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: accentColor,
                marginBottom: '8px',
              }}
            >
              Therapeutic Audio Downloads · By Julie Langton Smith MSc
            </div>
            <h2
              style={{
                fontFamily: isConceptA ? "'Cormorant Garamond', Georgia, serif" : "'Manrope', Inter, sans-serif",
                fontSize: isConceptA ? 'clamp(1.85rem, 3.5vw, 2.5rem)' : 'clamp(1.65rem, 3vw, 2.2rem)',
                fontWeight: isConceptA ? 600 : 800,
                color: headingColor,
                lineHeight: 1.2,
                margin: '0 0 12px',
              }}
            >
              Hypnotherapy Downloads
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: bodyColor, margin: 0 }}>
              Please see our selection of downloadable sessions below ({_PRICES.hypnotherapyDownload} each). Select one or more titles to include in your email, or enquire directly on any session — contact{' '}
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Hypnotherapy Audio Enquiry')}`}
                style={{ color: isConceptA ? '#2F5147' : '#14545A', fontWeight: 600 }}
              >
                {CONTACT.email}
              </a>{' '}
              and we will be happy to issue you an invoice for payment.
            </p>
          </div>

          {/* Selection & Email Summary Bar */}
          {/* <div
            className="tw-flex tw-flex-col sm:tw-flex-row sm:tw-items-center sm:tw-justify-between tw-gap-4"
            style={{
              background: cardBg,
              border: `1px solid ${borderColor}`,
              borderRadius: isConceptA ? '14px' : '10px',
              padding: '18px 22px',
              marginBottom: '28px',
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: headingColor, marginBottom: '4px' }}>
                {selectedDownloads.length > 0
                  ? `${selectedDownloads.length} Download Title${selectedDownloads.length > 1 ? 's' : ''} Selected`
                  : 'Choose Your Download Title(s) Below'}
              </div>
              <div style={{ fontSize: '13px', color: bodyColor, lineHeight: 1.5 }}>
                {selectedDownloads.length > 0
                  ? selectedDownloads.join(' • ')
                  : 'Tick any titles below to prepopulate your email enquiry to Julie, or use the email button on an individual title.'}
              </div>
            </div>

            <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-3">
              {selectedDownloads.length > 0 && (
                <Button
                  onClick={() => setSelectedDownloads([])}
                  variant="outline"
                  concept={concept}
                >
                  Clear Selection
                </Button>
              )}
              <Button
                href={buildDownloadMailtoHref(selectedDownloads)}
                variant="primary"
                concept={concept}
              >
                {selectedDownloads.length > 0
                  ? `Email Selected (${selectedDownloads.length})`
                  : 'Enquire via Email'}
              </Button>
            </div>
          </div> */}

          {/* 9 Download Titles Grid */}
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-6">
            {hypnotherapyDownloads.map((download) => {
              const isSelected = selectedDownloads.includes(download.title)
              const activeBorder = isConceptA ? '#2F5147' : '#14545A'

              return (
                <div
                  key={download.id}
                  style={{
                    background: cardBg,
                    borderRadius: isConceptA ? '16px' : '10px',
                    padding: '24px',
                    border: isSelected ? `2px solid ${activeBorder}` : `1px solid ${borderColor}`,
                    boxShadow: isSelected
                      ? '0 8px 24px rgba(20, 84, 90, 0.12)'
                      : '0 4px 16px rgba(0,0,0,0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  <div className="tw-flex tw-items-start tw-justify-between tw-gap-3" style={{ marginBottom: '10px' }}>
                    <span
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: accentColor,
                      }}
                    >
                      Therapeutic Audio Download
                    </span>

                    {/* <label
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: isSelected ? activeBorder : bodyColor,
                        userSelect: 'none',
                        flexShrink: 0,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleDownloadSelection(download.title)}
                        aria-label={`Select ${download.title}`}
                        style={{
                          width: '16px',
                          height: '16px',
                          accentColor: activeBorder,
                          cursor: 'pointer',
                        }}
                      />
                      {isSelected ? 'Selected' : 'Select'}
                    </label> */}
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: headingColor, margin: '0 0 8px', lineHeight: 1.35 }}>
                    {download.title}
                  </h3>

                  <div style={{ fontSize: '12px', color: '#777777', marginBottom: '12px' }}>
                    By Julie Langton Smith MSc
                  </div>

                  <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: bodyColor, margin: '0 0 20px', flex: 1 }}>
                    {download.desc}
                  </p>

                  <div
                    style={{
                      fontSize: '1.3rem',
                      fontWeight: 800,
                      color: isConceptA ? '#2F5147' : '#14545A',
                      fontFamily: isConceptA ? "'Cormorant Garamond', Georgia, serif" : "'Manrope', sans-serif",
                      marginBottom: '14px',
                    }}
                  >
                    {_PRICES.hypnotherapyDownload}
                  </div>

                  <Button
                    href={buildDownloadMailtoHref([download.title])}
                    variant="outline"
                    concept={concept}
                    className="tw-w-full"
                  >
                    Enquire via Email
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

