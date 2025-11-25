// Write your code here
import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {iplDetails} = props
  const {teamImageUrl, name, id} = iplDetails

  return (
    <li className="liCon">
      <Link to={`/team-matches/${id}`}>
        <div className="con12">
          <img src={teamImageUrl} alt={name} className="image1" />
          <p className="para">{name}</p>
        </div>
      </Link>
    </li>
  )
}

export default TeamCard
