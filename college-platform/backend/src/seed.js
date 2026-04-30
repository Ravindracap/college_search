require("dotenv").config();
const { pool, createTables } = require("./db");

const colleges = [
  {
    name: "Indian Institute of Technology Bombay",
    location: "Mumbai, Maharashtra",
    city: "Mumbai",
    state: "Maharashtra",
    rating: 4.8,
    total_fees: 900000,
    type: "Government",
    established: 1958,
    description:
      "IIT Bombay is one of India's premier engineering institutions, known for cutting-edge research and world-class faculty.",
    website: "https://www.iitb.ac.in",
  },
  {
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi, Delhi",
    city: "New Delhi",
    state: "Delhi",
    rating: 4.8,
    total_fees: 880000,
    type: "Government",
    established: 1961,
    description:
      "IIT Delhi is a top-ranked technical university located in the heart of the capital, offering world-class programs.",
    website: "https://home.iitd.ac.in",
  },
  {
    name: "Indian Institute of Technology Madras",
    location: "Chennai, Tamil Nadu",
    city: "Chennai",
    state: "Tamil Nadu",
    rating: 4.9,
    total_fees: 850000,
    type: "Government",
    established: 1959,
    description:
      "India's top-ranked engineering institution for multiple consecutive years with exceptional research output.",
    website: "https://www.iitm.ac.in",
  },
  {
    name: "BITS Pilani",
    location: "Pilani, Rajasthan",
    city: "Pilani",
    state: "Rajasthan",
    rating: 4.6,
    total_fees: 1800000,
    type: "Private",
    established: 1964,
    description:
      "BITS Pilani is a deemed university offering top engineering and science programs with a strong industry connect.",
    website: "https://www.bits-pilani.ac.in",
  },
  {
    name: "National Institute of Technology Trichy",
    location: "Tiruchirappalli, Tamil Nadu",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    rating: 4.4,
    total_fees: 550000,
    type: "Government",
    established: 1964,
    description:
      "NIT Trichy is consistently ranked among the top NITs in India with excellent placement records.",
    website: "https://www.nitt.edu",
  },
  {
    name: "Vellore Institute of Technology",
    location: "Vellore, Tamil Nadu",
    city: "Vellore",
    state: "Tamil Nadu",
    rating: 4.2,
    total_fees: 1200000,
    type: "Private",
    established: 1984,
    description:
      "VIT is a private deemed university known for its large campus, diverse programs, and strong placement cell.",
    website: "https://vit.ac.in",
  },
  {
    name: "Indian Institute of Technology Kanpur",
    location: "Kanpur, Uttar Pradesh",
    city: "Kanpur",
    state: "Uttar Pradesh",
    rating: 4.7,
    total_fees: 870000,
    type: "Government",
    established: 1959,
    description:
      "IIT Kanpur is famous for its research culture and producing some of India's finest engineers and scientists.",
    website: "https://www.iitk.ac.in",
  },
  {
    name: "Anna University",
    location: "Chennai, Tamil Nadu",
    city: "Chennai",
    state: "Tamil Nadu",
    rating: 4.0,
    total_fees: 400000,
    type: "Government",
    established: 1978,
    description:
      "Anna University is a technical university offering affordable quality education across engineering disciplines.",
    website: "https://www.annauniv.edu",
  },
  {
    name: "Delhi Technological University",
    location: "New Delhi, Delhi",
    city: "New Delhi",
    state: "Delhi",
    rating: 4.1,
    total_fees: 600000,
    type: "Government",
    established: 1941,
    description:
      "DTU is one of the oldest technical universities in India with strong alumni in top global companies.",
    website: "https://dtu.ac.in",
  },
  {
    name: "SRM Institute of Science and Technology",
    location: "Kattankulathur, Tamil Nadu",
    city: "Chennai",
    state: "Tamil Nadu",
    rating: 3.9,
    total_fees: 1400000,
    type: "Private",
    established: 1985,
    description:
      "SRM is a large private deemed university with campuses across India and strong industry partnerships.",
    website: "https://www.srmist.edu.in",
  },
  {
    name: "Indian Institute of Technology Kharagpur",
    location: "Kharagpur, West Bengal",
    city: "Kharagpur",
    state: "West Bengal",
    rating: 4.7,
    total_fees: 860000,
    type: "Government",
    established: 1951,
    description:
      "The oldest IIT in India with the largest campus, offering programs across engineering, law, architecture and more.",
    website: "https://www.iitkgp.ac.in",
  },
  {
    name: "Manipal Institute of Technology",
    location: "Manipal, Karnataka",
    city: "Manipal",
    state: "Karnataka",
    rating: 4.1,
    total_fees: 1600000,
    type: "Private",
    established: 1957,
    description:
      "MIT Manipal is a well-established private institution known for excellent facilities and campus life.",
    website: "https://manipal.edu/mit.html",
  },
  {
    name: "NIT Surathkal",
    location: "Surathkal, Karnataka",
    city: "Surathkal",
    state: "Karnataka",
    rating: 4.3,
    total_fees: 520000,
    type: "Government",
    established: 1960,
    description:
      "NIT Karnataka is a premier technical institute with strong research focus and good placement statistics.",
    website: "https://www.nitk.ac.in",
  },
  {
    name: "PSG College of Technology",
    location: "Coimbatore, Tamil Nadu",
    city: "Coimbatore",
    state: "Tamil Nadu",
    rating: 4.0,
    total_fees: 350000,
    type: "Private",
    established: 1951,
    description:
      "PSG Tech is one of South India's most reputed private engineering colleges with excellent industry ties.",
    website: "https://www.psgtech.edu",
  },
  {
    name: "Jadavpur University",
    location: "Kolkata, West Bengal",
    city: "Kolkata",
    state: "West Bengal",
    rating: 4.3,
    total_fees: 300000,
    type: "Government",
    established: 1955,
    description:
      "Jadavpur University is a premier state university known for quality engineering and arts education.",
    website: "https://jadavpuruniversity.in",
  },
  {
    name: "Thapar Institute of Engineering and Technology",
    location: "Patiala, Punjab",
    city: "Patiala",
    state: "Punjab",
    rating: 4.0,
    total_fees: 1500000,
    type: "Private",
    established: 1956,
    description:
      "Thapar University is a private deemed university known for strong academics and good placement record.",
    website: "https://www.thapar.edu",
  },
  {
    name: "IIT Roorkee",
    location: "Roorkee, Uttarakhand",
    city: "Roorkee",
    state: "Uttarakhand",
    rating: 4.6,
    total_fees: 840000,
    type: "Government",
    established: 1847,
    description:
      "The oldest technical institution in Asia, IIT Roorkee has a rich history and world-class programs.",
    website: "https://www.iitr.ac.in",
  },
  {
    name: "Amrita Vishwa Vidyapeetham",
    location: "Coimbatore, Tamil Nadu",
    city: "Coimbatore",
    state: "Tamil Nadu",
    rating: 3.8,
    total_fees: 1100000,
    type: "Private",
    established: 2003,
    description:
      "Amrita is a multi-campus private deemed university known for research output and diverse engineering programs.",
    website: "https://www.amrita.edu",
  },
  {
    name: "NIT Warangal",
    location: "Warangal, Telangana",
    city: "Warangal",
    state: "Telangana",
    rating: 4.2,
    total_fees: 510000,
    type: "Government",
    established: 1959,
    description:
      "NIT Warangal is one of the top NITs with consistent placement performance and academic excellence.",
    website: "https://www.nitw.ac.in",
  },
  {
    name: "Kalasalingam Academy of Research and Education",
    location: "Krishnankoil, Tamil Nadu",
    city: "Krishnankoil",
    state: "Tamil Nadu",
    rating: 3.6,
    total_fees: 700000,
    type: "Private",
    established: 1984,
    description:
      "KARE is a deemed university in Tamil Nadu offering engineering and science programs with a growing research focus.",
    website: "https://kalasalingam.ac.in",
  },
];

const coursesData = [
  { name: "B.Tech Computer Science", duration: "4 Years", fees_pct: 1.0, seats: 120, degree: "B.Tech" },
  { name: "B.Tech Electronics & Communication", duration: "4 Years", fees_pct: 0.95, seats: 90, degree: "B.Tech" },
  { name: "B.Tech Mechanical Engineering", duration: "4 Years", fees_pct: 0.9, seats: 90, degree: "B.Tech" },
  { name: "B.Tech Civil Engineering", duration: "4 Years", fees_pct: 0.85, seats: 60, degree: "B.Tech" },
  { name: "M.Tech Computer Science", duration: "2 Years", fees_pct: 0.6, seats: 40, degree: "M.Tech" },
  { name: "MBA Technology Management", duration: "2 Years", fees_pct: 0.7, seats: 60, degree: "MBA" },
];

const placementsData = [
  { year: 2024, avg_pct: 0.85, high_mult: 4.5, avg_base: 1200000 },
  { year: 2023, avg_pct: 0.82, high_mult: 4.2, avg_base: 1100000 },
];

const exams = ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "SRMJEEE", "MET"];

const reviewsData = [
  { reviewer: "Rahul S.", rating: 5.0, title: "Best decision of my life", body: "The faculty is world-class and the campus life is incredible. Placements exceeded my expectations.", batch: 2023 },
  { reviewer: "Priya M.", rating: 4.5, title: "Great academic environment", body: "Strong curriculum and great peers. Infrastructure is excellent. A bit expensive but worth it.", batch: 2022 },
  { reviewer: "Arun K.", rating: 4.0, title: "Good overall experience", body: "Decent college with good faculty for most departments. Placement support is solid.", batch: 2024 },
  { reviewer: "Divya R.", rating: 3.5, title: "Average experience", body: "College is decent but the administration could be more student-friendly. Good labs though.", batch: 2022 },
];

const seed = async () => {
  await createTables();
  const client = await pool.connect();

  try {
    console.log("🌱 Seeding colleges...");

    // Clear existing data in order
    await client.query("DELETE FROM reviews");
    await client.query("DELETE FROM cutoffs");
    await client.query("DELETE FROM placements");
    await client.query("DELETE FROM courses");
    await client.query("DELETE FROM colleges");
    await client.query("ALTER SEQUENCE colleges_id_seq RESTART WITH 1");

    for (const college of colleges) {
      // Insert college
      const res = await client.query(
        `INSERT INTO colleges (name, location, city, state, rating, total_fees, type, established, description, website)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id`,
        [college.name, college.location, college.city, college.state,
         college.rating, college.total_fees, college.type,
         college.established, college.description, college.website]
      );
      const collegeId = res.rows[0].id;

      // Insert courses
      for (const course of coursesData) {
        await client.query(
          `INSERT INTO courses (college_id, name, duration, fees, seats, degree_type)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [collegeId, course.name, course.duration,
           Math.round(college.total_fees * course.fees_pct / 4),
           course.seats, course.degree]
        );
      }

      // Insert placements
      for (const p of placementsData) {
        const avgPkg = Math.round(college.rating * p.avg_base * (0.9 + Math.random() * 0.2));
        const highPkg = Math.round(avgPkg * p.high_mult);
        const pct = Math.round(college.rating * p.avg_pct * 10) + Math.round(Math.random() * 5);
        await client.query(
          `INSERT INTO placements (college_id, year, avg_package, highest_package, placement_pct, top_recruiters)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [collegeId, p.year, avgPkg, highPkg, Math.min(pct, 98),
           "Google, Microsoft, Amazon, Infosys, TCS, Wipro, Flipkart"]
        );
      }

      // Insert cutoffs (exam-based)
      const exam = college.type === "Government"
        ? (college.rating >= 4.5 ? "JEE Advanced" : "JEE Main")
        : exams[Math.floor(Math.random() * (exams.length - 2)) + 2];

      const baseRank = Math.round((5.0 - college.rating) * 8000 + 100);
      await client.query(
        `INSERT INTO cutoffs (college_id, exam, category, min_rank, max_rank)
         VALUES ($1,$2,$3,$4,$5)`,
        [collegeId, exam, "General", baseRank, baseRank + 5000]
      );
      await client.query(
        `INSERT INTO cutoffs (college_id, exam, category, min_rank, max_rank)
         VALUES ($1,$2,$3,$4,$5)`,
        [collegeId, exam, "OBC", baseRank + 2000, baseRank + 10000]
      );
      await client.query(
        `INSERT INTO cutoffs (college_id, exam, category, min_rank, max_rank)
         VALUES ($1,$2,$3,$4,$5)`,
        [collegeId, exam, "SC/ST", baseRank + 5000, baseRank + 20000]
      );

      // Insert reviews
      for (const r of reviewsData) {
        const adjusted = Math.min(5.0, Math.max(1.0,
          r.rating + (college.rating - 4.0) * 0.3 + (Math.random() * 0.4 - 0.2)
        )).toFixed(1);
        await client.query(
          `INSERT INTO reviews (college_id, reviewer, rating, title, body, batch_year)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [collegeId, r.reviewer, adjusted, r.title, r.body, r.batch]
        );
      }

      console.log(`  ✅ ${college.name}`);
    }

    console.log("\n🎉 Seed complete! 20 colleges with courses, placements, cutoffs & reviews.");
  } catch (err) {
    console.error("❌ Seed error:", err.message);
  } finally {
    client.release();
    await pool.end();
  }
};

seed();