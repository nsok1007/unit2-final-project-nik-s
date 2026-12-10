import {Link} from 'react-router';

export default function ReusableItem({cskill}){ 
    return (
        <li key={cskill.id}>
            <Link to={'/copingskills/' + cskill.id}>
            {cskill.title}
            </Link>
        </li>
    )
};