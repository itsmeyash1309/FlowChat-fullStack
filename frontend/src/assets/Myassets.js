import homeBg from './home-bg.avif';
import appLogo from './FlowChat-logo.png';
import appName from './app-name.jpg';
import martin_png from './profile_martin.png';
import alison_png from './profile_alison.png';
import enrique_png from './profile_enrique.png';
import marco_png from './profile_marco.png';
import richard_png from './profile_richard.png'
import sendBtn from './send_button.svg';
import bg from './bg-test-2.avif'

const assets ={
    homeBg,
    appLogo,
    appName,
    martin_png,
    sendBtn,
    bg,
}

export const userDummyData = [
    {
        "_id": "680f50aaf10f3cd28382ecf2",
        "email": "test1@greatstack.dev",
        "fullName": "Alison Martin",
        "profilePic": alison_png,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f50e4f10f3cd28382ecf9",
        "email": "test2@greatstack.dev",
        "fullName": "Martin Johnson",
        "profilePic": martin_png,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f510af10f3cd28382ed01",
        "email": "test3@greatstack.dev",
        "fullName": "Enrique Martinez",
        "profilePic": enrique_png,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f5137f10f3cd28382ed10",
        "email": "test4@greatstack.dev",
        "fullName": "Marco Jones",
        "profilePic": marco_png,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f516cf10f3cd28382ed11",
        "email": "test5@greatstack.dev",
        "fullName": "Richard Smith",
        "profilePic": richard_png,
        "bio": "Hi Everyone, I am Using QuickChat",
    }
]

export default assets;