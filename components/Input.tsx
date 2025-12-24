import React from 'react'
import { StyleSheet, TextInput } from 'react-native'

const Input = (props: any) => {
  return (
    <TextInput 
        {...props}
        className='border border-gray-300 rounded-lg px-4 focus:text-gray-600 placeholder:text-gray-400'
    />
  )
}

export default Input

const styles = StyleSheet.create({})