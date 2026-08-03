import CounselorProfile from '../components/CounselorProfile'

function AcademicCounseling() {
  return (
    <CounselorProfile
      service="Academic Counseling"
      firstName="Ciara"
      lastName="Ramirez"
      title="Academic Counselor, PPS"
      specialties={['Specialty 1', 'Specialty 2']}
      quote=""
      bio="Hi! My name is Ciara Ramirez. I work with students and families to turn hard, overwhelming moments into clear, doable next steps — whether that's navigating school challenges, building better habits, or just having someone steady in your corner."
      image="/images/ciara-ramirez.jpg"
    />
  )
}

export default AcademicCounseling
