import {describe,expect,test} from 'bun:test'
import {isLanguage,rtlLanguage,localeCodes} from '../src/lib/ica-i18n'
import {localizedIcaRoute} from '../src/lib/ica-navigation'

describe('ICA Sorani locale and route regression',()=>{
 test('Sorani is a supported right-to-left language with the Iraq locale',()=>{
  expect(isLanguage('ckb')).toBe(true)
  expect(rtlLanguage('ckb')).toBe(true)
  expect(localeCodes.ckb).toBe('ckb-IQ')
 })
 test('internal navigation preserves query parameters and fragments when changing locale',()=>{
  expect(localizedIcaRoute('/topics?desk=finance#sources','ckb'))
   .toBe('/topics?desk=finance&lang=ckb#sources')
  expect(localizedIcaRoute('/topics?desk=finance&lang=ar#sources','en'))
   .toBe('/topics?desk=finance#sources')
 })
 test('external destinations are never rewritten as localized internal routes',()=>{
  expect(localizedIcaRoute('https://example.com/story?lang=ar','ckb'))
   .toBe('https://example.com/story?lang=ar')
 })
})
