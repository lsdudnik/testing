'use strict';
const fs=require('node:fs');
const path=require('node:path');
function replaceOnce(text,before,after,label) {
  if(text.split(before).length!==2) throw new Error('Ожидалось ровно одно совпадение: '+label);
  return text.replace(before,after);
}
function transformGame(source) {
  let game=source.replaceAll('YandexBridge','VKGame').replaceAll('YandexCloud','VKCloud')
    .replaceAll("'buro.","'vk.buro.").replaceAll("'buro3112.","'vk.buro3112.")
    .replaceAll('Яндекс Игры','VK').replaceAll('SDK Яндекс Игр','VK Bridge');
  game=replaceOnce(game,'  BuroFX.front(a, room, t, dt, RM);\n\n  a.font =',
    '  BuroFX.front(a, room, t, dt, RM);\n  window.VKUI.drawExitGuide(a,spots);\n\n  a.font =','exit guide');
  game=replaceOnce(game,'    if(talk) img.onload=()=>fitDialoguePortrait(img,src);',
    '    if(talk) window.VKUI.preparePortrait(frame,img,src,fitDialoguePortrait);','portrait rendering');
  game=replaceOnce(game,"  if(skipConfirmed)return finish(true);\n  if(state.done)return next();",
    "  if(skipConfirmed)return finish(true);\n  if(state.done)return next();\n  if(state.rewardedSkip){delete state.rewardedSkip;return finish(true);}",'pending skip reward');
  const start='  const change=()=>selectLevel(level,n=>{';
  const end='\n}\n\nfunction mail({level,q,board,finish,say,persist,live}) {';
  if(game.split(start).length!==2 || game.split(end).length!==2)throw new Error('Не удалось найти обработчики головоломок');
  const a=game.indexOf(start),b=game.indexOf(end,a);
  if(b<0)throw new Error('Неверный порядок обработчиков головоломок');
  game=game.slice(0,a)+fs.readFileSync(path.join(__dirname,'puzzle-actions.txt'),'utf8').trimEnd()+game.slice(b);
  game=replaceOnce(game,'()=>choose(selected)',
    "()=>current == null || selected >= current ? choose(selected) : window.VKUI.requestAdReward('понизить сложность до «'+levels[selected]+'»',()=>choose(selected),()=>show('Реклама недоступна','Сложность не изменилась. Можно продолжить играть или выбрать уровень выше.',[['Вернуться',()=>selectLevel(current,choose,back),true]]))",
    'rewarded difficulty decrease');
  game=replaceOnce(game,'Чтобы сменить сложность во время игры, попросите Кубика. Пройденные задания сохранятся.',
    'Первый выбор и повышение сложности бесплатны. Понижение сложности — за рекламу. Пройденные задания сохранятся.',
    'difficulty explanation');
  return game;
}
module.exports={transformGame};
