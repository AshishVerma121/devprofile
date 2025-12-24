import '../../App.css';
function SkillList({skills}) {
    console.log('SkillList props:', skills);
    return (
        <div>
            {skills && skills.length > 0 ? (
                <>
                    {skills.map((skill) => (<Skill skill={skill.skill} color={skill.bgcolor} level={skill.level} />))}
                </>
            ) : (
                <p>No skills listed.</p>
            )}
        </div>
    )
}

function  Skill({skill, color, level}) {
    return (
        <div style={{backgroundColor: color}} className='skills-list'>
           <span >{skill}</span>
           <span>
            {level === 'beginner' && '★☆☆'}
            {level === 'intermediate' && '★★☆'}
            {level === 'advanced' && '★★★'}
           </span>
        </div>
    )
}
export default SkillList;