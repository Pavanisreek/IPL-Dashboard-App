// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {isLoading: true, iplData: []}

  componentDidMount() {
    this.renderData()
  }

  renderData = async () => {
    const fetchUrl = await fetch('https://apis.ccbp.in/ipl')
    const data = await fetchUrl.json()
    console.log(data)
    const updateData = data.teams.map(e => ({
      id: e.id,
      name: e.name,
      teamImageUrl: e.team_image_url,
    }))
    this.setState({iplData: updateData, isLoading: false})
  }

  renderIplPage = () => {
    const {iplData} = this.state

    return (
      <ul className="ulCon">
        {iplData.map(e => (
          <TeamCard key={e.id} iplDetails={e} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="con">
        <div className="con1">
          <div className="con11">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
              className="image"
            />
            <h1 className="head">IPL Dashboard</h1>
          </div>
          {isLoading ? (
            <div className="loader-container">
              <Loader type="Oval" color="#ffffff" height="50" />
            </div>
          ) : (
            this.renderIplPage()
          )}
        </div>
      </div>
    )
  }
}

export default Home
