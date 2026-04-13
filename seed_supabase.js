const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://khwfdbyrphkjgmkfeqbb.supabase.co',
  'sb_publishable_f6C_Pz0A-l0kgre16RQDAw_nStic0R_'
);

async function seedDatabase() {
  console.log("Starting data seed for Supabase...");

  // 1. Destinations
  const destinations = [
    { country_name: "India", tagline: "The Value Hub", description: "Top-tier healthcare at incredibly affordable rates.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQZaDpfpFFF3DOO2smjkpcs7r0C6tdDF2Vcphyaq6G58zXtczDhuoGkMPl6yyinartPyId8RQXQSr4TcRXeYB7b70wrNt1qC9MOAnTkJAW_lv66lIytC7o77UXxyKBMeodqZh52b0-mC5HI_riy-NCJfZQAuqIDDCc90rSe_poSmx96fGkVL9cMxygfaT3r4i03kF5y09p_gfV2pEJd1NE47wSvGWB0ygovD6PEWrQjrQhXB6WfCSvl-e59_bAKWmzUydVMM45kgc" },
    { country_name: "Thailand", tagline: "Wellness Oasis", description: "World-renowned for luxury recovery and excellent clinical outcomes.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLH1TsXo777siMCGhqY88b_R8RWsAMexGU5tTezMcsPCOqBz0wRLwydKNFhU_crbeH9m0OLv-QqAzbBHEUn8izYLO-0T1CxdFXqJeHKiT_zW-yvd-gC2TxmHx0n5-NaBmWxT0HKS5tyehDr1N3TcEp_gNJio13HqphblIGv4FMEBqVVLGG0zLYdXnQ07qL_wOwYoSDqZQV0_rQwsj-a6kfXhMxIMKT9u9h3i7-1fAAbo8xP5pQKBWO18FYOFUrhfbkTXxa8ZF9CrY" },
    { country_name: "Turkey", tagline: "Bridge of Specialties", description: "Leading the way in aesthetics, dentistry, and complex surgeries.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBebJ8wQ_zCwYl8zd_DZW9MVoLnE1xAA36MOERssA2I6BYa2ggzStbScync7_P7A5KJYbSeko8sVxAOyQA53rYsm0ig_uaC3R0akvNKgSxnM0l763r20bZ-A-YqZZlSBwFmgdu3J6e96BlAw4iD4_Ykbg-dPa2kWNA7B-sVdko2NiqR5D-yfgciBBpynbCm_GMeE2TWxLvcv1svm6LLmd1fl2x3nNRkx80rfDguY2c2SBXbzvplv0x0cqRr1w4VfHFYLw0MVLTRJl0" },
    { country_name: "UAE", tagline: "Luxury Care", description: "Ultra-modern JCI facilities with premium guest services.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCazZPlsryPdTGpIYuXl0RSiJOuL-M1oExo4KHRCzn9AfTwqgM0ciDiOvT-MV4vXPybHro4tQbjfLE1cimFq6iNeU9YZVr0CubHFIQcZLQ8HtGBFEcHQwHFDkLREjZf9vQI8X_EMufQzDwkqakCJl_wPinUDiLpNj_DFPtu1VHJ5HQmd3L-j9i0ULR8wyNxLeYBUudKnjNUv9t7RCZgNkxUeIM8LwnyKERM-PhaXvvSx3GbOHQheG95KDJhWFjP39u4ribsWC6ImAE" },
    { country_name: "Singapore", tagline: "Medical Excellence", description: "Advanced medical technologies and strict safety frameworks.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzRtXmG33DUZf7afdSGwX1356SeuEmX35vKULFsYkr-Wv_V056A6JbqgYj1WyqbVpTS5qVRKN0YW3jtVcRLQfIWIVWETcX1_f4nCWZ8hzJWpuj6r3DP1Gf_xJBVur4M84XZg0kmcbljwOvolJWbFbmrVrtL5SFnkTkXiuW5p0hp29p4GR64Kmqc7wb7EhSnITXKsmvAlGDUcf_HVEcYUdgJv-1hvoAZywrU_XBJ5GVSfj9NrRSJMDwcQW_lzqf-B3wJv9ZYLs1ruc" },
    ...Array.from({ length: 15 }).map((_, i) => ({
      country_name: `Destination Exotique ${i + 6}`,
      tagline: `Spécialité Mondiale ${i + 6}`,
      description: "Des infrastructures médicales modernes alliant tourisme et santé de pointe.",
      image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjaHlh-SqC03deGKOP3O7I7t5qQbhMVv2eVmLBpJxE-RtdlF9tgl57tYmnh3iU0FJBo6qwIMSg9H-IjErV3QGBNyW7FULZNmyzh72UqJPSSMgeSS_vhZanqYyQPwWPrXzebOM89PFnPe7Z4fS6a9JXYDWX7e8I4tFq-XCkOW8Li-YCPBZnMLHJA4i5BOxvBxZ-fSCMK3oYPyuMQdiWqpj5j1FzEVdQdcitW6FcDptMPgxk7Le5zMtDNICvwI8MVFPQiZld8ZvYlCo"
    }))
  ];

  // 2. Treatments
  const treatments = [
    { name: "Cardiology", icon_name: "cardiology", short_description: "Advanced heart surgeries and minimally invasive procedures.", starting_price: "$3,500" },
    { name: "Orthopedics", icon_name: "orthopedics", short_description: "Joint replacements and spine surgeries using robotic precision.", starting_price: "$4,200" },
    { name: "Oncology", icon_name: "oncology", short_description: "Comprehensive cancer care with latest immunotherapy protocols.", starting_price: "$5,000" },
    { name: "Neurology", icon_name: "neurology", short_description: "Expert treatment for complex brain and spinal cord disorders.", starting_price: "$4,800" },
    { name: "Fertility / IVF", icon_name: "pregnant_woman", short_description: "High success rate fertility treatments with compassionate care.", starting_price: "$3,800" },
    ...Array.from({ length: 15 }).map((_, i) => ({
      name: `Traitement Spécialisé ${i + 6}`,
      icon_name: "medical_services",
      short_description: "Une prise en charge complète avec des technologies robotiques avancées.",
      starting_price: `$${2500 + i * 200}`
    }))
  ];

  // 3. Hospitals
  const hospitals = [
    { name: "Apollo Hospitals", city: "Chennai", country: "India", rating: 4.9, reviews_count: 5200, accreditations: ['JCI', 'NABH'], description: "Pioneer of integrated healthcare in Asia.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjaHlh-SqC03deGKOP3O7I7t5qQbhMVv2eVmLBpJxE-RtdlF9tgl57tYmnh3iU0FJBo6qwIMSg9H-IjErV3QGBNyW7FULZNmyzh72UqJPSSMgeSS_vhZanqYyQPwWPrXzebOM89PFnPe7Z4fS6a9JXYDWX7e8I4tFq-XCkOW8Li-YCPBZnMLHJA4i5BOxvBxZ-fSCMK3oYPyuMQdiWqpj5j1FzEVdQdcitW6FcDptMPgxk7Le5zMtDNICvwI8MVFPQiZld8ZvYlCo" },
    { name: "Bumrungrad International", city: "Bangkok", country: "Thailand", rating: 4.8, reviews_count: 8500, accreditations: ['JCI'], description: "Southeast Asia's premium medical destination.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBebJ8wQ_zCwYl8zd_DZW9MVoLnE1xAA36MOERssA2I6BYa2ggzStbScync7_P7A5KJYbSeko8sVxAOyQA53rYsm0ig_uaC3R0akvNKgSxnM0l763r20bZ-A-YqZZlSBwFmgdu3J6e96BlAw4iD4_Ykbg-dPa2kWNA7B-sVdko2NiqR5D-yfgciBBpynbCm_GMeE2TWxLvcv1svm6LLmd1fl2x3nNRkx80rfDguY2c2SBXbzvplv0x0cqRr1w4VfHFYLw0MVLTRJl0" },
    { name: "Cleveland Clinic", city: "Abu Dhabi", country: "UAE", rating: 4.9, reviews_count: 3100, accreditations: ['JCI', 'ISO'], description: "Bringing US standard medical excellence to the Middle East.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCazZPlsryPdTGpIYuXl0RSiJOuL-M1oExo4KHRCzn9AfTwqgM0ciDiOvT-MV4vXPybHro4tQbjfLE1cimFq6iNeU9YZVr0CubHFIQcZLQ8HtGBFEcHQwHFDkLREjZf9vQI8X_EMufQzDwkqakCJl_wPinUDiLpNj_DFPtu1VHJ5HQmd3L-j9i0ULR8wyNxLeYBUudKnjNUv9t7RCZgNkxUeIM8LwnyKERM-PhaXvvSx3GbOHQheG95KDJhWFjP39u4ribsWC6ImAE" },
    { name: "Fortis Memorial", city: "Gurugram", country: "India", rating: 4.7, reviews_count: 4100, accreditations: ['JCI', 'NABH'], description: "Multi-specialty quarternary care hospital.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLH1TsXo777siMCGhqY88b_R8RWsAMexGU5tTezMcsPCOqBz0wRLwydKNFhU_crbeH9m0OLv-QqAzbBHEUn8izYLO-0T1CxdFXqJeHKiT_zW-yvd-gC2TxmHx0n5-NaBmWxT0HKS5tyehDr1N3TcEp_gNJio13HqphblIGv4FMEBqVVLGG0zLYdXnQ07qL_wOwYoSDqZQV0_rQwsj-a6kfXhMxIMKT9u9h3i7-1fAAbo8xP5pQKBWO18FYOFUrhfbkTXxa8ZF9CrY" },
    { name: "Medanta - The Medicity", city: "Delhi NCR", country: "India", rating: 4.8, reviews_count: 6500, accreditations: ['JCI', 'NABH'], description: "One of India's largest multi-super specialty institutes.", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzRtXmG33DUZf7afdSGwX1356SeuEmX35vKULFsYkr-Wv_V056A6JbqgYj1WyqbVpTS5qVRKN0YW3jtVcRLQfIWIVWETcX1_f4nCWZ8hzJWpuj6r3DP1Gf_xJBVur4M84XZg0kmcbljwOvolJWbFbmrVrtL5SFnkTkXiuW5p0hp29p4GR64Kmqc7wb7EhSnITXKsmvAlGDUcf_HVEcYUdgJv-1hvoAZywrU_XBJ5GVSfj9NrRSJMDwcQW_lzqf-B3wJv9ZYLs1ruc" },
    ...Array.from({ length: 15 }).map((_, i) => ({
      name: `Hôpital d'Excellence Partenaire ${i + 6}`,
      city: "Ville Métropolitaine",
      country: "Destination Populaire",
      rating: 4.5 + (Math.random() * 0.5),
      reviews_count: 1000 + (Math.random() * 2000),
      accreditations: ['JCI'],
      description: "Centre de pointe reconnu pour la sécurité de ses protocoles chirurgicaux.",
      image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAW_95pC0t2W78L7khno0jUu0QLDdJ4IIAPUZqBZMqtfZrUuPbdnDDOsDmM6INuajOyEL-IJTKVCmQCCDrRsvokHS0_DtWAf2McGu64V5h95g8QSifB6gz0AB76_q5UCOSeY95aJ7xxtwRjGqxFEcxgqMy8kGaENjdI_TuV-_Yr_M-2__w_TK7LQw4PyWqLHAU7BxpFJwJrW4qmVw70ZmVBAecGb_BDW0vJ2WhQX9yNHzzxwMsEY5dlUc918Tzk-fQqjmP_Tv7TgSg"
    }))
  ];

  // 4. Packages
  const packages = [
    { title: "Full Executive Check-up", badge_text: "Limited Time", description: "Comprehensive head-to-toe screening including cardiac, renal, and advanced imaging for international patients.", price: "$850", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZX0dhQiKJbTeKabBthrd87utqo-oFW8MR4bwbe-3Kl_4qZLauHS2NiZ9-5in5jE70lsFQwYcfCzXBEIoZUG-vYzaqoWu-wRCqBjy9CvURYwdj8nOvKP4ZgC8wsbKmFZ7-yODlxCtovxDDH8roPP40fxhORONYuA7Sn_TFqnwsbNpfODxHUVKo6Au8-0QxneoMYc_lVWWnTkBoUjBmgBs26BK5N2VKdhtIBkyansHEm13ejAfePom8FLA4UjLwVXd0FL7eFOfY188" },
    { title: "Cardiac Excellence Suite", badge_text: "Special Offer", description: "Premium screening by top cardiologists, including Angiography and detailed cardiac consultations.", price: "$1,200", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLH1TsXo777siMCGhqY88b_R8RWsAMexGU5tTezMcsPCOqBz0wRLwydKNFhU_crbeH9m0OLv-QqAzbBHEUn8izYLO-0T1CxdFXqJeHKiT_zW-yvd-gC2TxmHx0n5-NaBmWxT0HKS5tyehDr1N3TcEp_gNJio13HqphblIGv4FMEBqVVLGG0zLYdXnQ07qL_wOwYoSDqZQV0_rQwsj-a6kfXhMxIMKT9u9h3i7-1fAAbo8xP5pQKBWO18FYOFUrhfbkTXxa8ZF9CrY" },
    { title: "IVF Foundation Package", badge_text: "Special Offer", description: "Start your journey with expert fertility guidance. Includes initial tests, consultation, and accommodation support.", price: "$3,900", image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCazZPlsryPdTGpIYuXl0RSiJOuL-M1oExo4KHRCzn9AfTwqgM0ciDiOvT-MV4vXPybHro4tQbjfLE1cimFq6iNeU9YZVr0CubHFIQcZLQ8HtGBFEcHQwHFDkLREjZf9vQI8X_EMufQzDwkqakCJl_wPinUDiLpNj_DFPtu1VHJ5HQmd3L-j9i0ULR8wyNxLeYBUudKnjNUv9t7RCZgNkxUeIM8LwnyKERM-PhaXvvSx3GbOHQheG95KDJhWFjP39u4ribsWC6ImAE" },
    ...Array.from({ length: 17 }).map((_, i) => ({
      title: `Forfait Exclusif de Santé N°${i + 4}`,
      badge_text: i % 3 === 0 ? "POPULAIRE" : "ALL INCLUSIVE",
      description: "Prise en charge intégrale incluant les transferts aéroport, tests cliniques, et consultations privées.",
      price: `$${800 + i * 350}`,
      image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQZaDpfpFFF3DOO2smjkpcs7r0C6tdDF2Vcphyaq6G58zXtczDhuoGkMPl6yyinartPyId8RQXQSr4TcRXeYB7b70wrNt1qC9MOAnTkJAW_lv66lIytC7o77UXxyKBMeodqZh52b0-mC5HI_riy-NCJfZQAuqIDDCc90rSe_poSmx96fGkVL9cMxygfaT3r4i03kF5y09p_gfV2pEJd1NE47wSvGWB0ygovD6PEWrQjrQhXB6WfCSvl-e59_bAKWmzUydVMM45kgc"
    }))
  ];

  // 5. Leads
  const leads = [
    { full_name: "Jean Dupont", country: "France", whatsapp: "+33612345678", medical_condition: "Problème cardiaque sévère", status: "Nouveau" },
    { full_name: "Aisha Kone", country: "Côte d'Ivoire", whatsapp: "+22501234567", medical_condition: "Consultation FIV et fertilité", status: "Contacté" },
    { full_name: "Kwame Mensah", country: "Ghana", whatsapp: "+233241234567", medical_condition: "Arthrose du genou", status: "En Traitement" },
    ...Array.from({ length: 17 }).map((_, i) => ({
      full_name: `Patient Potentiel ${i + 4}`,
      country: i % 2 === 0 ? "Madagascar" : "Sénégal",
      whatsapp: `+00112233${i}`,
      medical_condition: "Besoin d'un second avis médical pour opération spécialisée.",
      status: "Nouveau"
    }))
  ];

  const tasks = [
    { table: 'destinations', data: destinations },
    { table: 'treatments', data: treatments },
    { table: 'hospitals', data: hospitals },
    { table: 'packages', data: packages },
    { table: 'leads', data: leads }
  ];

  for (const task of tasks) {
    const { error } = await supabase.from(task.table).insert(task.data);
    if (error) {
      console.error(`Error inserting into ${task.table}:`, error.message);
    } else {
      console.log(`Successfully seeded 20 rows into ${task.table}`);
    }
  }

  console.log("Seeding complete!");
}

seedDatabase();
