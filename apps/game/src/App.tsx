import { useState } from 'react'
import './App.css'

type Language = 'ar' | 'en'
type Screen = 'intro' | 'character'

const content = {
  ar: {
    subtitle: 'عالمك. حياتك. قراراتك.',
    title: 'اصنع تاريخك',
    description: 'مرحباً بك في شبيليا، عالم مفتوح تبدأ فيه رحلتك وتكتب فيه قصتك بنفسك.',
    enter: 'ابدأ رحلتك',
    explore: 'اكتشف العالم',
    capital: 'العاصمة اشبيليا',
    palace: 'القصر الرئاسي',
    online: 'عالم مفتوح',
    economy: 'اقتصاد حي',
    community: 'مجتمع متكامل',
    characterTitle: 'لنبدأ بصناعة شخصيتك',
    characterDesc: 'اختر اسماً يرافقك في رحلتك داخل شبيليا.',
    name: 'اسم الشخصية',
    placeholder: 'اكتب اسم شخصيتك',
    back: 'عودة',
    create: 'متابعة',
    preview: 'هذه معاينة أولية لإنشاء الشخصية. لم يتم حفظ البيانات على خادم بعد.',
    brand: 'شبل¹',
  },
  en: {
    subtitle: 'Your world. Your life. Your choices.',
    title: 'Write Your Legacy',
    description: 'Welcome to Shebilia, an open world where your journey begins and your story is yours to shape.',
    enter: 'Begin Your Journey',
    explore: 'Explore the World',
    capital: 'Ashbilia Capital',
    palace: 'Presidential Palace',
    online: 'Open World',
    economy: 'Living Economy',
    community: 'Connected Society',
    characterTitle: 'Create Your Character',
    characterDesc: 'Choose a name that will accompany you across Shebilia.',
    name: 'Character Name',
    placeholder: 'Enter character name',
    back: 'Back',
    create: 'Continue',
    preview: 'This is an initial character creation preview. Your data is not saved to a server yet.',
    brand: 'SHEBL¹',
  },
}

function App() {
  const [language, setLanguage] = useState<Language>('ar')
  const [screen, setScreen] = useState<Screen>('intro')
  const [characterName, setCharacterName] = useState('')
  const [created, setCreated] = useState(false)
  const t = content[language]
  const isArabic = language === 'ar'

  function submitCharacter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (characterName.trim().length >= 2) setCreated(true)
  }

  return (
    <main className={`app ${isArabic ? 'rtl' : 'ltr'}`} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#" onClick={() => setScreen('intro')} aria-label={t.brand}>
          <span className="brand-mark">♛</span>
          <span>{t.brand}</span>
        </a>

        <div className="top-actions">
          <span className="world-status"><i /> {t.online}</span>
          <button
            className="language-button"
            onClick={() => setLanguage(isArabic ? 'en' : 'ar')}
            aria-label="Change language"
          >
            {isArabic ? 'EN' : 'عربي'}
          </button>
        </div>
      </header>

      {screen === 'intro' ? (
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> {t.capital}</div>
            <h1>{t.title}<span className="gold-dot">.</span></h1>
            <p className="subtitle">{t.subtitle}</p>
            <p className="description">{t.description}</p>

            <div className="hero-buttons">
              <button className="primary-button" onClick={() => setScreen('character')}>
                {t.enter}<span>↗</span>
              </button>
              <button className="secondary-button" onClick={() => setScreen('character')}>
                {t.explore}
              </button>
            </div>

            <div className="features">
              <div><span className="feature-icon">⌂</span><span>{t.capital}</span></div>
              <div><span className="feature-icon">◇</span><span>{t.economy}</span></div>
              <div><span className="feature-icon">◎</span><span>{t.community}</span></div>
            </div>
          </div>

          <div className="city-scene" aria-label={t.capital}>
            <div className="scene-sun" />
            <div className="scene-orbit orbit-one" />
            <div className="scene-orbit orbit-two" />
            <div className="mountains mountain-back" />
            <div className="mountains mountain-front" />
            <div className="city-glow" />
            <div className="city-buildings">
              {Array.from({ length: 13 }, (_, i) => (
                <div className={`building building-${i + 1}`} key={i}>
                  <span />
                </div>
              ))}
            </div>
            <div className="palace">
              <div className="palace-flag">♛</div>
              <div className="palace-dome" />
              <div className="palace-roof" />
              <div className="palace-body">
                <div className="palace-columns"><i /><i /><i /><i /><i /></div>
                <div className="palace-door" />
              </div>
              <div className="palace-base" />
            </div>
            <div className="scene-caption">
              <span>{t.palace}</span>
              <small>SHEBILIA · 001</small>
            </div>
            <div className="scene-frame" />
          </div>
        </section>
      ) : (
        <section className="character-screen">
          <div className="character-card">
            <div className="character-symbol">♛</div>
            {!created ? (
              <>
                <div className="eyebrow centered">SHEBILIA · CHARACTER</div>
                <h2>{t.characterTitle}</h2>
                <p>{t.characterDesc}</p>
                <form onSubmit={submitCharacter}>
                  <label htmlFor="character-name">{t.name}</label>
                  <input
                    id="character-name"
                    value={characterName}
                    onChange={(event) => setCharacterName(event.target.value)}
                    placeholder={t.placeholder}
                    minLength={2}
                    maxLength={24}
                    required
                    autoComplete="off"
                  />
                  <button className="primary-button form-button" type="submit">
                    {t.create}<span>↗</span>
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="eyebrow centered">SHEBILIA · PREVIEW</div>
                <h2>{characterName}</h2>
                <p>{t.preview}</p>
                <button className="primary-button form-button" onClick={() => setCreated(false)}>
                  {t.back}
                </button>
              </>
            )}
            <button className="back-button" onClick={() => { setScreen('intro'); setCreated(false) }}>
              ← {t.back}
            </button>
          </div>
        </section>
      )}

      <footer className="footer">
        <span>© SHEBL¹</span>
        <span>THE WORLD IS YOURS TO SHAPE</span>
        <span>VERSION 0.1 · PRE-ALPHA</span>
      </footer>
    </main>
  )
}

export default App
