const systemFormats = {
    date: { moment: 'YYYY-MM-DD', dateFns: 'yyyy-MM-dd' },
    time: { moment: 'HH:mm:ss', dateFns: 'HH:mm:ss' },
    hour24Minute: { moment: 'HH:mm', dateFns: 'HH:mm' },
    dateTime: { moment: 'YYYY-MM-DD HH:mm:ss', dateFns: 'yyyy-MM-dd HH:mm:ss' },
    month3Day1Year: { moment: 'MMM D, YYYY', dateFns: 'MMM d, yyyy' },
    month3Day2Year: { moment: 'MMM DD, YYYY', dateFns: 'MMM dd, yyyy' },
    rbcDayHeader: { moment: 'dddd MMM Do', dateFns: 'EEEE MMM do' },
    rbcAgendaHeader: { moment: 'MMM Do', dateFns: 'MMM do' },
    billsDataTableDate: { moment: 'DD MMM', dateFns: 'dd MMM' },
    billsDataTableTime: { moment: 'h:mm a', dateFns: 'h:mm a' }
}

const dateLibrary = 'dateFns'

export const DF_DATE = systemFormats.date[dateLibrary]
export const DF_TIME = systemFormats.time[dateLibrary]
export const DF_H24M = systemFormats.hour24Minute[dateLibrary]
export const DF_DATE_TIME = systemFormats.dateTime[dateLibrary]
export const DF_FRIENDLY = systemFormats.month3Day2Year[dateLibrary]
export const DF_FRIENDLY1 = systemFormats.month3Day1Year[dateLibrary]
export const DF_RBC_DAY = systemFormats.rbcDayHeader[dateLibrary]
export const DF_RBC_AGENDA = systemFormats.rbcAgendaHeader[dateLibrary]
export const DF_BILL_DATE = systemFormats.billsDataTableDate[dateLibrary]
export const DF_BILL_TIME = systemFormats.billsDataTableTime[dateLibrary]
