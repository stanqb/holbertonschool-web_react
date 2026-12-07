import { useSelector } from 'react-redux';
import { getCurrentYear, getFooterCopy } from '../../utils/utils';

function Footer() {
  const { isLoggedIn } = useSelector((state) => state.auth);

  return (
    <div className="App-footer mt-auto mx-3 bg-white border-t-4 border-[color:var(--main-color)] py-4 text-center italic text-xl max-[912px]:py-2 max-[912px]:text-base">
      <p>
        Copyright {getCurrentYear()} - {getFooterCopy(false)}
      </p>
      {isLoggedIn && (
        <p>
          <a href="#">Contact us</a>
        </p>
      )}
    </div>
  );
}

export default Footer;
