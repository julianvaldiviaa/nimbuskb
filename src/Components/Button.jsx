import { Link } from 'react-router-dom'

const Button = ({bg, text, href, hover, px, py, size, mx, my, borderColor, BorderSize, special}) => {
  return <Link className={`${bg} text-white ${px} ${py} rounded-xl font-extrabold uppercase transition-all duration-300 ${hover} ${mx} ${my} ${size} 
  ${borderColor} ${BorderSize} ${special}`} to={href}>
    {text}
    </Link>;
};

export default Button;
