import './pages.css'

export default function Contact(){
  
    return(
        <div>
            <h1 className="header-title">Contact</h1>
            <div className="portrait-container">
                <img className="portrait" src="/selfportrait.jpg" alt="Self portrait of Nik Sokol, developer of MoonLit. They have shoulder-length black hair, and are wearing a knit orange top."/>
            </div>

            <div className="body">
                <p>MoonLit is an application designed and developed by Nik Sokol. With a bachelor's degree in psychology and a minor in graphic design, they draw on their academic background to help make valuable resources for supporting mental wellbeing more accessible.</p> <br></br>
                <p>Drawing from lived experience, they have chosen to curate tools informed by the following evidence-based psychotherapy approaches:</p> <br></br>
                <ul className="therapyapproaches">
                    <li>Dialectical Behavior Therapy (DBT)</li>
                    <li>Acceptance & Commitment Therapy (ACT)</li>
                    <li>Skills Training in Affective and Interpersonal Regulation (STAIR)</li>
                </ul> <br></br>
                <div className="extra-text">
                    <br></br>
                    <h3><a href="mailto:sokoln12@gmail.com" target="_blank">Email Me</a></h3>
                    <br></br>
                    <br></br>
                </div>
            </div>
        </div>
    );
}

