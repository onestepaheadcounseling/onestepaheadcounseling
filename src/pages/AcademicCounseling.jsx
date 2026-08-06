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
      bio="I am passionate about helping students build the academic, organizational, and executive functioning skills they need to thrive both in and out of the classroom. I have had the privilege of working with students across all grade levels, allowing me to understand the unique challenges and strengths that come with each stage of development. I earned my Master of Arts in School Counseling from Concordia University Irvine, where I developed a strong foundation in supporting students academically, socially, and emotionally. I believe that every student’s goals, learning style, and journey are unique, which is why I take an individualized approach to counseling and coaching. By tailoring strategies to each student’s specific needs, I strive to empower them with the confidence, skills, and support necessary to reach their full potential."
      image="/images/ciara-ramirez.jpg"
    />
  )
}

export default AcademicCounseling
