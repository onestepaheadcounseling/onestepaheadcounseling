import CounselorProfile from '../components/CounselorProfile'

function TherapyCounseling() {
  return (
    <CounselorProfile
      service="Therapy & Mental Health"
      firstName="Kaylah"
      lastName="Ramirez"
      title="Licensed Therapist"
      specialties={['Specialty 1', 'Specialty 2']}
      quote="My goal is to provide a safe and collaborative environment for individuals to express themselves freely without fear of judgment."
      bio="Helping youth and young adults navigate life and challenges has become a passion of mine. My therapeutic strategy is rooted in Cognitive Behavioral Therapy (CBT). This means that I work with clients to identify patterns in thinking and behaviors that are linked to the presenting challenges they are facing. As a client grows to learn about themselves in therapy, goals and strategies are set to help them better manage their thoughts, behaviors, and develop skills to navigate through life’s current and future obstacles/challenges. I am passionate about providing clients with a safe, open-minded, and welcoming environment. I understand that therapy is a unique experience for each individual and I aim to collaborate with clients throughout their therapeutic journey. I believe therapy should provide individuals with an opportunity to communicate in a safe space, learn skills, and better understand themselves. Everyone deserves an opportunity to feel seen and heard throughout their life."
      image="/images/therapy-counselor.jpg"
    />
  )
}

export default TherapyCounseling
