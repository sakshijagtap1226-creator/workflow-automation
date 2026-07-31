function NotificationCard({

    notification,

    onMarkRead

}){

    return(

        <div
            className={`notification-card ${
                notification.is_read ? "read" : "unread"
            }`}
        >

            <div>

                <h3>

                    {notification.title}

                </h3>

                <p>

                    {notification.message}

                </p>

                <small>

                    {notification.created_at}

                </small>

            </div>

            {

                !notification.is_read && (

                    <button
                        onClick={()=>
                            onMarkRead(notification.id)
                        }
                    >

                        Mark Read

                    </button>

                )

            }

        </div>

    )

}

export default NotificationCard;