// src/store/slices/filterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { FilterState } from '@/types'

const initialState: FilterState = {
  category: null,
  priceRange: null,
  searchQuery: '',
  sort: null,
}

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string | null>) => {
      state.category = action.payload
    },
    setPriceRange: (state, action: PayloadAction<[number, number] | null>) => {
      state.priceRange = action.payload
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setSort: (state, action: PayloadAction<'asc' | 'desc' | null>) => {
      state.sort = action.payload
    },
    resetFilters: (state) => {
      state.category = null
      state.priceRange = null
      state.searchQuery = ''
      state.sort = null
    },
  },
})

export const { setCategory, setPriceRange, setSearchQuery, setSort, resetFilters } = filterSlice.actions
export default filterSlice.reducer