Config = {}

Config.Command = 'fraktsioonid'
Config.DefaultKey = 'F6'

Config.Factions = {
    {
        name = 'Politsei- ja Piirivalveamet',
        slogan = 'Korrakaitse ja turvalisus',
        color = '#2d71e0',
        members = {
            { name = 'Mari Kask', rank = 'Ülemkomissar', onDuty = true },
            { name = 'Jaan Tamm', rank = 'Vaneminspektor', onDuty = true },
            { name = 'Karl Rõuk', rank = 'Juhtivuurija', onDuty = false },
            { name = 'Liis Parts', rank = 'Operaator', onDuty = true }
        }
    },
    {
        name = 'Terviseamet',
        slogan = 'Kiirabi ja erakorraline abi',
        color = '#3fbf80',
        members = {
            { name = 'Helena Piir', rank = 'Peaarst', onDuty = true },
            { name = 'Pavel Kallaste', rank = 'Erakorraline Paramedik', onDuty = true },
            { name = 'Maarja Pärt', rank = 'Parameedik', onDuty = false }
        }
    },
    {
        name = 'Lossi MC',
        slogan = 'Vennad teel',
        color = '#c75b39',
        members = {
            { name = 'Sander Ploom', rank = 'President', onDuty = true },
            { name = 'Mikk Joandi', rank = 'Teine president', onDuty = false },
            { name = 'Lauri Vee', rank = 'Road Captain', onDuty = false },
            { name = 'Kirke Mänd', rank = 'Prospect', onDuty = true }
        }
    },
    {
        name = 'Linna Valitsus',
        slogan = 'Planeerimine ja areng',
        color = '#d9a63a',
        members = {
            { name = 'Rein Mets', rank = 'Linnapea', onDuty = true },
            { name = 'Kairit Saar', rank = 'Arendusjuht', onDuty = true },
            { name = 'Kairi Põder', rank = 'Avalike suhete spetsialist', onDuty = false }
        }
    }
}
