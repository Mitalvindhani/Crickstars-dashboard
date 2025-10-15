import STRINGS from "../globals/strings.jsx"
import IMAGES from "../globals/images.jsx"
import '../styles/noData.css';

const NoData = () => {

    return (
        <div>
            <div className="nodata-container" >
                <img className="nodata-img" src={IMAGES.NODATA} alt={STRINGS.NO_DATA_FOUND} />
            </div>
        </div>
    )
}
export default NoData;
