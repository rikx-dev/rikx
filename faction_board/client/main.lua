local uiOpen = false

local function sendFactionData()
    SendNUIMessage({
        type = 'setFactions',
        factions = Config.Factions
    })
end

local function toggleBoard(state)
    uiOpen = state
    SetNuiFocus(uiOpen, uiOpen)
    SendNUIMessage({ type = 'toggle', show = uiOpen })

    if uiOpen then
        sendFactionData()
    end
end

RegisterCommand(Config.Command, function()
    toggleBoard(not uiOpen)
end, false)

RegisterKeyMapping(Config.Command, 'Ava fraktsioonide tahvel', 'keyboard', Config.DefaultKey)

RegisterNUICallback('close', function(_, cb)
    toggleBoard(false)
    cb('ok')
end)

RegisterNUICallback('refresh', function(_, cb)
    sendFactionData()
    cb('ok')
end)

CreateThread(function()
    while true do
        Wait(0)

        if uiOpen then
            DisableControlAction(0, 1, true)
            DisableControlAction(0, 2, true)
            DisableControlAction(0, 142, true)
            DisableControlAction(0, 18, true)
            DisableControlAction(0, 322, true)
            DisableControlAction(0, 106, true)
        end
    end
end)
