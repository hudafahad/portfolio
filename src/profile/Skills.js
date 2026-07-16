
function Skills (){
   const Myskills = ["HTML","CSS"];
    return (
        <div>
        <h1 className="skills-titel">My Skills </h1>
        <ul className="skills-list">
         { Myskills.map((skill)=>  (
          <li>{skill}</li>
          ))}
          </ul>
    </div>
)}
export default Skills;