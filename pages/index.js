import Head from 'next/head'
import Image from 'next/image'

export default function Home() {
  return (
    <div className='min-h-screen bg-gray-50 text-gray-800'>
      <Head>
        <title>LC Rohith - Portfolio</title>
      </Head>

      <header className='bg-green-700 text-white p-6 text-center'>
        <h1 className='text-4xl font-bold'>LC Rohith</h1>
        <p className='text-lg'>Data Analyst | B.Com Graduate</p>
      </header>

      <main className='max-w-4xl mx-auto p-6'>
        <section className='mb-6 text-center'>
          <Image src='/profile.jpg' alt='LC Rohith' width={200} height={200} className='rounded-full mx-auto'/>
        </section>

        <section className='mb-6'>
          <h2 className='text-2xl font-semibold mb-2'>About Me</h2>
          <p>
            I am LC Rohith, a detail-oriented and analytical B.Com graduate with a Data Analyst certification from ExcelR.
            I specialize in SQL, Excel, Power BI, and Tableau, with practical experience creating dashboards, cleaning datasets,
            and delivering actionable insights. My background includes hands-on projects like bank loan analytics dashboards,
            where I translated complex data into clear visual stories. I thrive in collaborative environments, have a strong
            foundation in finance and statistics, and am passionate about using data to drive better business decisions.
          </p>
        </section>

        <section className='mb-6'>
          <h2 className='text-2xl font-semibold mb-2'>Education</h2>
          <p><strong>Bachelor of Commerce (B.Com)</strong>, St. Joseph’s College, Bangalore (2020 – 2024)</p>
          <ul className='list-disc pl-6'>
            <li>CMA Foundation Cleared</li>
            <li>Coursework: Accounting, Finance, Business Statistics</li>
          </ul>
        </section>

        <section className='mb-6'>
          <h2 className='text-2xl font-semibold mb-2'>Experience</h2>
          <p><strong>Data Analyst Intern</strong>, ExcelR (Bangalore) | Duration: 3 Months</p>
          <ul className='list-disc pl-6'>
            <li>Developed interactive dashboards using Excel, Power BI, and Tableau</li>
            <li>Conducted data cleaning and analysis to support client reporting</li>
            <li>Collaborated with a team to meet project deadlines and deliver insights</li>
          </ul>
        </section>

        <section className='mb-6'>
          <h2 className='text-2xl font-semibold mb-2'>Projects</h2>
          <p><strong>Bank Loan Analytics Dashboard</strong></p>
          <ul className='list-disc pl-6'>
            <li>Tools: SQL, Power BI, Tableau, Excel</li>
            <li>Created KPIs and visual reports to analyze loan disbursements, defaults, and demographics</li>
            <li>Improved understanding of data-driven business decisions and dashboard storytelling</li>
          </ul>
        </section>

        <section>
          <h2 className='text-2xl font-semibold mb-2'>Skills</h2>
          <p>Power BI, Tableau, Excel, SQL, Dashboard Design, Data Cleaning, Communication</p>
        </section>
      </main>

      <footer className='bg-gray-200 text-center p-4 mt-6'>
        <p>&copy; 2025 LC Rohith</p>
      </footer>
    </div>
  )
}
