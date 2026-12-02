from PIL import Image
R='site/render/'
crops={
 'everyday-city':('04_everyday_experience',(0,780,1797,1580)),
 'everyday-compromises':('04_everyday_experience',(0,1640,1797,2820)),
 'everyday-normal':('04_everyday_experience',(0,3020,1797,4060)),
 'challenge':('05_design_challenge',(0,0,1797,930)),
 'sys-loops':('10_system_relationships',(0,220,1382,1780)),
 'sys-iceberg':('10_system_relationships',(0,2040,1382,2820)),
 'sys-leverage':('10_system_relationships',(0,2840,1382,3540)),
 'sys-ecosystem':('10_system_relationships',(0,3540,1382,4580)),
 'sys-intervene':('10_system_relationships',(0,4580,1382,6130)),
 'design-brief':('11_design_brief',(0,0,1797,1697)),
 'ux-storyboard':('16_experience_strategy',(0,40,1797,2100)),
 'ux-planes':('16_experience_strategy',(0,2140,1797,4330)),
 'info-design':('17_information_architecture',(0,30,1797,2010)),
}
for n,(f,b) in crops.items():
    im=Image.open(R+f+'.png').convert('RGB').crop(b); im.save(f'images/site/{n}.jpg',quality=88); print(n,im.size)
