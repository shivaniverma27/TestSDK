import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '63b65491cfc94c69992d5d52b76d39e0'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '34350d12d6064aa58f0bb18898171db6'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '73335379d7814412a768a3beacd61751'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8c21fc230abf40c9bfc99c907813af4d'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'b3488c6b9c874e33b9509f5ff080fc26'
                    }
                }
            }
        }
    }
}
