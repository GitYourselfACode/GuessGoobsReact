import { useState } from "react"
import ImageZoom from "./ImgaeZoom";

const GoobsPicsList = [
    "../../public/BabyGoobs.png",
    "../../public/BlueSteelGoobs.png",
    "../../public/CabinetGoobs.png",
    "../../public/CornettoGoobs.png",
    "../../public/DinnerGuestGoobs.png",
    "../../public/DoubleSkankersGoobs.png",
    "../../public/ElevatorGoobs.png",
    "../../public/FishingGoobs.png",
    "../../public/FaceGoobs.png",
    "../../public/InterviewGoobs.png",
    "../../public/LazySundayGoobs.png",
    "../../public/LickGoobs.png",
    "../../public/SickDayGoobs.png",
    "../../public/SnowblindGoobs.png",
    "../../public/SideEyeGoobs.png",
    "../../public/SongOfMyGoobs.png",
    "../../public/TeefersGoobs.png",
    "../../public/ThrillerGoobs.png",
    "../../public/TurtleGoobs.png",
    "../../public/PastryGoobs.png",
    "../../public/StonerGoobs.png"
];
const backCard = [
    "../../guess-who-back-.png"
];
const describer = [
    "Baby Goobs",
    "Blue Steel Goobs",
    "Cabinet Goobs",
    "Cornetto Goobs.",
    "Dinner Guest Goobs",
    "Double Skankers Goobs",
    "PTSD Goobs",
    "Fishing Goobs",
    "Face Goobs",
    "Interview Goobs",
    "Lazy Sunday Goobs",
    "Lick Goobs",
    "Sick Day Goobs",
    "Snowblind Goobs",
    "Side-eye Goobs",
    "Song Of My Goobs",
    "Teefers Goobs",
    "Thriller Goobs",
    "Turtle Goobs",
    "Pastry Goobs",
    "Stoner Goobs"
]

function Pictures() {


    const [firstBoard, setFirstBoard] = useState(GoobsPicsList);
    const [secondBoard, setSecondBoard] = useState(GoobsPicsList);
    const [currentPlayer, setCurrentPlayer] = useState(1);
    const currentBoard = (currentPlayer === 1 ? firstBoard : secondBoard);

    function switchPlayer() {
        setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    }


    function replacePhoto(index: number) {

        if (currentPlayer === 1) {
            const firstFutureBoard = [...firstBoard];
            if (firstFutureBoard[index] === backCard[0]) {
                firstFutureBoard[index] = GoobsPicsList[index]
            } else {
                firstFutureBoard[index] = backCard[0];
            }
            setFirstBoard(firstFutureBoard);
        } else {
            const secFutureBoard = [...secondBoard];
            if (secondBoard[index] === GoobsPicsList[index]) {
                secFutureBoard[index] = backCard[0];
            } else {
                secFutureBoard[index] = GoobsPicsList[index];
            }
            setSecondBoard(secFutureBoard);
        }

        // const newCards = [...currentBoard];
        // if (currentBoard[index] === backCard[0]) {
        //     newCards[index] = GoobsPicsList[index];
        // } else {
        //     newCards[index] = backCard[0];
        // }
        // setBoard(newCards);
    }


    return (
        <>
            <div className="split">
                <p className="biggerFont">Current Player: {currentPlayer}</p>
                <button onClick={switchPlayer} >Switch Players</button>
            </div>
            <div className="goob-pics">
                {
                    currentBoard.map((photo, index) => (
                        <div className="goob-pics" key={index}>
                            <ImageZoom src={photo} alt={`Guess ${index + 1}`} description={describer[index]} />
                            <button onClick={() => replacePhoto(index)} >
                                flip down
                            </button>
                        </div>
                    ))
                }
                {/* // currentBoard.map((photo, index) => (
                //     <div className="goob-pics" key={index}>
                //         <ImageZoom src={photo} alt={`Guess ${index + 1}`} description={description[index]} />
                //         <button onClick={() => replacePhoto(index)}>
                //             Flip Down
                //         </button>
                //     </div>
                // )) */}

            </div>
        </>
    )
}
export default Pictures;