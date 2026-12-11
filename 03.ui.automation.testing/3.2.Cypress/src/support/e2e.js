import 'cypress-mochawesome-reporter/register'
import { register as registerCypressGrep } from '@cypress/grep'
registerCypressGrep()
require('cypress-terminal-report/src/installLogsCollector')()
