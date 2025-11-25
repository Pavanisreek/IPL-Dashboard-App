// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import MatchCard from '../MatchCard'
import LatestMatch from '../LatestMatch'
import './index.css'

class TeamMatches extends Component {
  state = {isLoading: true, teamData: []}

  componentDidMount() {
    this.getIplDetails()
  }

  getIplDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const fetchData = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await fetchData.json()
    console.log(data)

    const formatData = {
      teamBannerUrl: data.team_banner_url,
      latestMatch: {
        umpires: data.latest_match_details.umpires,
        result: data.latest_match_details.result,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        id: data.latest_match_details.id,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(e => ({
        umpires: e.umpires,
        result: e.result,
        manOfTheMatch: e.man_of_the_match,
        id: e.id,
        date: e.date,
        venue: e.venue,
        competingTeam: e.competing_team,
        competingTeamLogo: e.competing_team_logo,
        firstInnings: e.first_innings,
        secondInnings: e.second_innings,
        matchStatus: e.match_status,
      })),
    }
    this.setState({teamData: formatData, isLoading: false})
  }

  renderIplList = () => {
    const {teamData} = this.state
    const {recentMatches} = teamData

    return (
      <ul className="ulConn">
        {recentMatches.map(e => (
          <MatchCard teamDetails={e} key={e.id} />
        ))}
      </ul>
    )
  }

  renderIplTeamData = () => {
    const {teamData} = this.state
    const {teamBannerUrl, latestMatch} = teamData

    return (
      <div className="cont">
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />
        <div className="cont1">
          <LatestMatch latestMatch={latestMatch} />
          {this.renderIplList()}
        </div>
      </div>
    )
  }

  getTeamCss = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    switch (id) {
      case 'RCB':
        return 'rcb'
      case 'KKR':
        return 'kkr'
      case 'KXP':
        return 'kxp'
      case 'CSK':
        return 'csk'
      case 'RR':
        return 'rr'
      case 'MI':
        return 'mi'
      case 'SRH':
        return 'srh'
      case 'DC':
        return 'dc'
      default:
        return ''
    }
  }

  render() {
    const {isLoading} = this.state
    const className = this.getTeamCss()

    return (
      <div className={`con3 ${className}`}>
        {isLoading ? (
          <div className="loader-container">
            <Loader type="Oval" color="#ffffff" height="50" />
          </div>
        ) : (
          this.renderIplTeamData()
        )}
      </div>
    )
  }
}

export default TeamMatches
