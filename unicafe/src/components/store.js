import { create } from 'zustand';

export const useCounterStore = create((set) => ({
    good: 0,
    neutral: 0,
    bad: 0,
    all: 0,
    average: 0,
    positive: 0,
    incrementGood: () => set((state) => {
        const newGood = state.good + 1
        const newAll = state.all + 1
        const newAverage = (newGood - state.bad) / newAll
        const newPositive = (newGood / newAll) * 100
        return {
            good: newGood,
            all: newAll,
            average: newAverage,
            positive: newPositive,
        }
    }),
    incrementNeutral: () => set((state) => {
        const newNeutral = state.neutral + 1
        const newAll = state.all + 1
        const newAverage = (state.good - state.bad) / newAll
        const newPositive = (state.good / newAll) * 100
        return {
            neutral: newNeutral,
            all: newAll,
            average: newAverage,
            positive: newPositive,
        }
    }),
    incrementBad: () => set((state) => {
        const newBad = state.bad + 1
        const newAll = state.all + 1
        const newAverage = (state.good - newBad) / newAll
        const newPositive = (state.good / newAll) * 100
        return {
            bad: newBad,
            all: newAll,
            average: newAverage,
            positive: newPositive,
        }
    }),
}))