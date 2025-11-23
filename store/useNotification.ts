import { create } from "zustand";

interface Notification {
    message: string
    isError: boolean
}

interface NotificationStore {
    notification: Notification
    addNotification: (message: string, isError: boolean) => void
    removeNotification: () => void
}

export const useNotification = create<NotificationStore>()((set) => ({
    notification: {
        message: "",
        isError: false
    },

    //AÑADE LA NOTIFICACION
    addNotification: (message: string, isError: boolean) => {
        set({
            notification: {
                message,
                isError
            }
        })

        setTimeout(() => {
            set({
                notification: {
                    message: "",
                    isError: false
                }
            })
        }, 3000)
    },
    
    // LIMPIA LA NOTIFICACION (ACTUALMENTE SIN USOS)
    removeNotification: () => {
        set({
            notification: {
                message: "",
                isError: false
            }
        })
    }
}))