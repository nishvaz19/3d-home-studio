import {create} from 'zustand'
export const useStudio=create(set=>({model:null,setModel:model=>set({model})}))
