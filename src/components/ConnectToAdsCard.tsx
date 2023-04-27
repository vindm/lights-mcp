import {useEffect, useState} from "react";


function loginWithFacebook(e) {
    e.preventDefault();
    FB.login(response => {
        if (response.authResponse) {
            console.log('Welcome!  Fetching your information.... ');
            FB.api('/me', function (response) {
                console.log('Good to see you, ' + response.name + '.');
            });
        } else {
            console.log('User cancelled login or did not fully authorize.');
        }
    }, {
        config_id: '2206939382836954',


    })

}

enum LoggedInStatus {
    LOADING,
    LOGGED_IN,
    NOT_LOGGED_IN
}

function useFacebookLoggedIn() {
    const [fbLoggedIn, setFbLoggedIn] = useState<LoggedInStatus>(LoggedInStatus.LOADING)
    useEffect(() => {
        FB.getLoginStatus(function (response) {
            console.log(response)
            if (response.status == "connected") {
                setFbLoggedIn(LoggedInStatus.LOGGED_IN)
            } else {
                setFbLoggedIn(LoggedInStatus.NOT_LOGGED_IN)
            }
        });
    }, [])
    return [fbLoggedIn]
}


function FacebookLogin() {


    if (fbLoggedIn === LoggedInStatus.NOT_LOGGED_IN)
        return
    if (fbLoggedIn === LoggedInStatus.LOGGED_IN)
        return <button type="button" disabled
                       className="text-white bg-gray-400  focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-5 py-2.5 mr-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">
            Connected with Facebook
        </button>
}

function Card(props) {
    return <div
        className="relative block p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {props.header}
        </h5>
        <button type="button"
                className="absolute ml-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700 fixed top-5 right-5"
                data-dismiss-target="#toast-default" aria-label="Close">
            <span className="sr-only">Close</span>
            <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"
                 xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clip-rule="evenodd"></path>
            </svg>
        </button>
        <div>{props.children}</div>
    </div>
}

export function ConnectToAdsCard() {
    const [fbLoggedIn] = useFacebookLoggedIn();
    if (fbLoggedIn == LoggedInStatus.NOT_LOGGED_IN) {
        return <Card header="Connect with your Ad accounts to get started!">
            <button type="button" onClick={loginWithFacebook}
                    className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-5 py-2.5 mr-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">
                Connect with Facebook
            </button>
        </Card>
    }
    if (fbLoggedIn === LoggedInStatus.LOGGED_IN) {
        return <Card header="Status">
            Facebook syncing
        </Card>
    }

        }