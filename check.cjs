const fs = require('fs'), assert = require('assert/strict')
const read = file => fs.readFileSync('src/main/webapp/front/pages/'+file+'.jsp','utf8')
const detail = read('ershouchexinxi/detail')
const form = read('dingjinzhifu/add').replace(/\r/g,'')
const storage = new Map()
const localStorage = {setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)}
let route
const write = new Function('localStorage','jump','acrossTable',detail.split('onAcrossTap(acrossTable){')[1].split(/\n\s*},/)[0])
const load = new Function('localStorage','vue','http',form.slice(form.indexOf("if(http.getParam('corss'))")).split('// 提交')[0])
function choose(chexing) {
  write.call({detail:{chexing}},localStorage,url=>route=url,'dingjinzhifu')
  assert.equal(route,'../dingjinzhifu/add.jsp?corss=true')
}
function openForm(expected) {
  const vue={detail:{}}
  load(localStorage,vue,{getParam:k=>new URLSearchParams(route.split('?')[1]).get(k)})
  assert.equal(vue.detail.chexing,expected)
  console.log('form',expected)
}
choose('A01')
openForm('A01')
choose('A01')
choose('B02')
openForm('B02')

