import logoFs from '../assets/img/logoFs.png';

interface logoFsProps {
  type?: string;
  size: number;
}

const LogoFs = ({ size, ...props }: logoFsProps) => {
  return (
    <img src={logoFs} alt="FoodlyShare" width={size} {...props} />
  );
};

export default LogoFs;