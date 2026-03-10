import WujieVue from 'wujie-vue3'

export default lifecycles

const lifecycles = {
  beforeLoad: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} beforeLoad`)
  },
  beforeMount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} beforeMount`)
  },
  afterMount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} afterMount`)
  },
  beforeUnmount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} beforeUnmount`)
  },
  afterUnmount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} afterUnmount`)
  },
  activated: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} activated`)
  },
  deactivated: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} deactivated`)
  },
  loadError: (url: string, e: Error) => {
    console.error(`[MicroApp] ${url} 加载失败`, e)
  }
}