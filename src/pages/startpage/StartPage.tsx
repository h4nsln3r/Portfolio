import classNames from 'classnames';
import { useState } from 'react';
import './startpage.scss';

interface Props {
}

export const CATEGORYS = {
    // TODO
    FOURU: '4',
    ABOUT: 'ABOUT',
    PROJECTS: 'PROJECTS',
    ATM: 'ATM'
};


const StartPage = ({ }: Props) => {
    const [targetCategory, setTargetCategory] = useState<string>("")
    const openMenu = () => {

    }
    console.log("targetCategory", targetCategory)

    return (
        <div>
            <main className='container'>
                <div className={
                    classNames('item item__4u',
                        { "item--open": targetCategory === CATEGORYS.FOURU },
                        { "item--closed": (targetCategory !== "" && targetCategory !== CATEGORYS.FOURU) }
                    )}
                    onClick={() => targetCategory === "" ? setTargetCategory(CATEGORYS.FOURU) : setTargetCategory("")}>
                    4
                </div>
                <div className={
                    classNames('item item__about',
                        { "item--open": targetCategory === CATEGORYS.ABOUT },
                        { "item--closed": (targetCategory !== "" && targetCategory !== CATEGORYS.ABOUT) }
                    )}
                    onClick={() => targetCategory === "" ? setTargetCategory(CATEGORYS.ABOUT) : setTargetCategory("")}>
                    About
                </div>
                <div className={
                    classNames('item item__projects',
                        { "item--open": targetCategory === CATEGORYS.PROJECTS },
                        { "item--closed": (targetCategory !== "" && targetCategory !== CATEGORYS.PROJECTS) }
                    )}
                    onClick={() => targetCategory === "" ? setTargetCategory(CATEGORYS.PROJECTS) : setTargetCategory("")}>
                    Projects
                </div>
                <div className={
                    classNames('item item__atm',
                        { "item--open": targetCategory === CATEGORYS.ATM },
                        { "item--closed": (targetCategory !== "" && targetCategory !== CATEGORYS.ATM) }
                    )}
                    onClick={() => targetCategory === "" ? setTargetCategory(CATEGORYS.ATM) : setTargetCategory("")}>
                    ATM
                </div>
            </main >
            {targetCategory === "" && (
                <div className="nav nav__bullseye"></div>
            )}
        </div >
    )
}
// 
export default StartPage;