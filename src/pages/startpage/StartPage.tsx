import { useState } from 'react';
import './startpage.scss';
import Category from '../../components/Category';
import classNames from 'classnames';

interface Props {
    CATEGORYS: any;
}

const StartPage = ({ CATEGORYS }: Props) => {
    const [targetCategory, setTargetCategory] = useState<string>("")
    console.log("CATEGORYS", CATEGORYS)
    return (
        <>
            <main className='container'>
                {Object.keys(CATEGORYS).map((cssClass) => {
                    console.log("category", cssClass)
                    return (
                        <Category
                            category={cssClass}
                            targetCategory={targetCategory}
                            setTargetCategory={(cssClass: string) => setTargetCategory(cssClass)}>
                            {cssClass}
                        </Category>
                    );
                })}

            </main >

            {targetCategory === "" ? (
                <>
                    Halles

                    <div className="nav nav__bullseye" />
                </>
            ) : (
                <div className="nav nav__cross" onClick={() => setTargetCategory("")} />
            )}
        </>
    )
}
// 
export default StartPage;