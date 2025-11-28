// pages/index.js



export async function getStaticProps() {

  const data = {

    university: {

      name: "KL University",

      motto: "Knowledge Leadership",

      established: 1980,

      location: "Vijayawada, Andhra Pradesh, India",

    },



    departments: [

      "Computer Science & Engineering",

      "Electronics & Communication Engineering",

      "Mechanical Engineering",

      "Civil Engineering",

      "Business Administration",

    ],



    faculty: [

      { name: "Dr. Ramesh Kumar", department: "CSE", role: "Professor" },

      { name: "Dr. Anitha Varma", department: "ECE", role: "Associate Professor" },

      { name: "Mr. Suresh Babu", department: "Mechanical", role: "Senior Lecturer" },

    ],

  };



  return {

    props: { data },

  };

}



export default function Home({ data }) {

  const { university, departments, faculty } = data;



  const styles = {

    page: {

      fontFamily: "Arial, sans-serif",

      background: "#F5F9FF",

      color: "#1A1A1A",

      padding: "30px",

      lineHeight: "1.6",

    },

    header: {

      background: "#004AAD",

      padding: "20px",

      color: "white",

      borderRadius: "10px",

      marginBottom: "25px",

    },

    section: {

      background: "white",

      padding: "20px",

      borderRadius: "10px",

      marginBottom: "20px",

      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",

    },

    title: {

      marginBottom: "10px",

      color: "#004AAD",

    },

  };



  return (

    <div style={styles.page}>

      {/* Header */}

      <div style={styles.header}>

        <h1>{university.name}</h1>

        <p><i>{university.motto}</i></p>

        <p><strong>Established:</strong> {university.established}</p>

        <p><strong>Location:</strong> {university.location}</p>

      </div>



      {/* Departments */}

      <div style={styles.section}>

        <h2 style={styles.title}>Departments</h2>

        <ul>

          {departments.map((dept, index) => (

            <li key={index}>{dept}</li>

          ))}

        </ul>

      </div>



      {/* Faculty */}

      <div style={styles.section}>

        <h2 style={styles.title}>Faculty Members</h2>

        {faculty.map((member, index) => (

          <p key={index}>

            <strong>{member.name}</strong> — {member.role}, {member.department} Dept.

          </p>

        ))}

      </div>

    </div>

  );

}
