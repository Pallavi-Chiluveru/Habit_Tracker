import api from './apiClient.js';
export const list=async resource=>(await api.get(`/${resource}`)).data.items;
export const create=async(resource,item)=>(await api.post(`/${resource}`,item)).data.item;
export const update=async(resource,id,item)=>(await api.patch(`/${resource}/${id}`,item)).data.item;
export const remove=async(resource,id)=>api.delete(`/${resource}/${id}`);
