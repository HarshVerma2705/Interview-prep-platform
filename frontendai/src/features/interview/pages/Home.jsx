import "../styles/home.scss";

const Home = () => {
  return (
    <main className="home">
        <div className="intervie-input-group">
        <div className="left">
            <textarea name="jobDescription" id="jobDescription" placeholder="Enter job description"></textarea>   
        </div>

        <div className="right">
            <div className="input-group">
                <label className="file-input" htmlFor="resume">Upload Resume</label>
                <input hidden type="file" name="resume" id="resume" accept=".pdf" />
            </div>
            <div className="input-group">
                <label htmlFor="selfDescription">Self Description</label>
                <textarea name="selfDescription" id="selfDescription" placeholder="Enter self description"></textarea>
            </div>
            <button>Generate Report</button>
        </div>
        </div>
    </main>
  )
}

export default Home