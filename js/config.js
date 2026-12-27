/**
 * SWAMI VIVEKANAND CONVENT SCHOOL
 * Central Configuration File
 * Edit this file to update school information site-wide.
 */

const SVS_CONFIG = {

  // ── SCHOOL INFO ──────────────────────────────────────────
  school: {
    name:        "Swami Vivekanand Convent School",
    shortName:   "SVS Convent School",
    tagline:     "Building Bright Futures Through Quality Education",
    type:        "English Medium School",
    classes:     "LKG to Class 8",
    timing:      "8:00 AM – 2:00 PM",
    timingDays:  "Monday to Saturday",
    bus:         false,  // Bus facility NOT available
    location:    "Jari Bazar, Prayagraj, Uttar Pradesh, India",
    email:       "kesharwaniajay697@gmail.com",
    mapLink:     "https://www.google.com/maps/search/Jari+Bazar+Prayagraj",
  },

  // ── STAFF ────────────────────────────────────────────────
  staff: [
    {
      id:          "ajay",
      name:        "Ajay Sir",
      designation: "Manager",
      phone:       "9794503121",
      image:       "Teacher/Ajay sir.png",
      subject:     "School Management",
    },
    {
      id:          "raju",
      name:        "Raju Sir",
      designation: "Head Master",
      phone:       "8172875847",
      image:       "Teacher/Raju sir.png",
      subject:     "School Administration",
    },
    {
      id:          "lakshmi",
      name:        "Laxmi Mam",
      designation: "School Coordinator",
      phone:       "8081574884",
      image:       "Teacher/Lakshmi Mam.png",
      subject:     "School Coordination",
    },
    {
      id:          "satya",
      name:        "Satya Prakash Sir",
      designation: "Mathematics Teacher",
      phone:       "8423097769",
      image:       "Teacher/Rajesh sir.jpeg",   // best available match
      subject:     "Mathematics",
    },
    {
      id:          "karan",
      name:        "Karan Sir",
      designation: "Computer Education",
      phone:       "8303687760",
      image:       "Teacher/karan sir.png",
      subject:     "Computer Science",
    },
  ],

  // ── CLASSES ──────────────────────────────────────────────
  classes: [
    { level: "LKG",     group: "Early Education",   icon: "🌱" },
    { level: "UKG",     group: "Early Education",   icon: "🌿" },
    { level: "Class 1", group: "Primary Education", icon: "📗" },
    { level: "Class 2", group: "Primary Education", icon: "📘" },
    { level: "Class 3", group: "Primary Education", icon: "📙" },
    { level: "Class 4", group: "Primary Education", icon: "📕" },
    { level: "Class 5", group: "Primary Education", icon: "📔" },
    { level: "Class 6", group: "Upper Primary",     icon: "🔬" },
    { level: "Class 7", group: "Upper Primary",     icon: "🔭" },
    { level: "Class 8", group: "Upper Primary",     icon: "🏆" },
  ],

  // ── SUBJECTS ─────────────────────────────────────────────
  subjects: [
    { name: "English",               icon: "📖" },
    { name: "Hindi",                  icon: "📝" },
    { name: "Mathematics",            icon: "🔢" },
    { name: "Environmental Studies",  icon: "🌍" },
    { name: "Science",                icon: "⚗️"  },
    { name: "Social Studies",         icon: "🗺️"  },
    { name: "Computer Education",     icon: "💻" },
  ],

  // ── GALLERY IMAGES ───────────────────────────────────────
  gallery: [
    { src: "School/2.jpeg",                       alt: "School Building – Swami Vivekanand Convent School",  cat: "campus"     },
    { src: "School/3.jpeg",                       alt: "School Front View with Welcome Mural",               cat: "campus"     },
    { src: "School/IMG20261221115630.jpg.jpeg",   alt: "School Building Close-Up",                           cat: "campus"     },
    { src: "School/1.jpeg",                       alt: "Students Studying in Classroom",                     cat: "classroom"  },
    { src: "School/4.jpeg",                       alt: "Students Writing Examination",                       cat: "classroom"  },
    { src: "School/5.jpeg",                       alt: "Classroom Learning Session",                         cat: "classroom"  },
    { src: "School/6.jpeg",                       alt: "Students in Class",                                  cat: "classroom"  },
    { src: "School/9.jpeg",                       alt: "Girls Studying with Teacher",                        cat: "classroom"  },
    { src: "School/11.jpeg",                      alt: "Girls Classroom Learning",                           cat: "classroom"  },
    { src: "School/12.jpeg",                      alt: "Class in Progress",                                  cat: "classroom"  },
    { src: "School/7.jpeg",                       alt: "Morning Assembly – Boys",                            cat: "events"     },
    { src: "School/8.jpeg",                       alt: "Morning Assembly – Girls in Uniform",                cat: "events"     },
  ],

  // ── DEVELOPER ────────────────────────────────────────────
  developer: {
    name:      "BIBHU EDUTECH",
    email:     "bibhuedutech@gmail.com",
    whatsapp:  "916307345294",
    waLink:    "https://wa.me/916307345294",
    mailLink:  "mailto:bibhuedutech@gmail.com",
  },

  // ── ANNOUNCEMENT BAR ─────────────────────────────────────
  announcement: "Welcome to Swami Vivekanand Convent School – Jari Bazar, Prayagraj",

};

// Make config available globally
window.SVS_CONFIG = SVS_CONFIG;
