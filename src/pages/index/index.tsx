import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { trips } from '../../data/trips'
import './index.scss'

export default function Index () {
  return (
    <View className='home-page'>
      <View className='home-shell'>
        <View className='home-hero'>
          <Text className='home-badge'>Taro React H5 · 面向 GitHub Pages 的周末自驾攻略库</Text>
          <Text className='home-title'>把周末自驾计划做成一个可持续扩展的前端项目</Text>
          <Text className='home-subtitle'>
            现在保留宜昌方案，同时加入天柱山。后续要新增别的路线时，只需要补一份行程数据和几张图，不需要重做整套静态页。
          </Text>
          <View className='home-metrics'>
            <View className='home-metric'>
              <Text className='home-metric__value'>{trips.length}</Text>
              <Text className='home-metric__label'>已收录计划</Text>
            </View>
            <View className='home-metric'>
              <Text className='home-metric__value'>H5</Text>
              <Text className='home-metric__label'>PC / 手机双端适配</Text>
            </View>
            <View className='home-metric'>
              <Text className='home-metric__value'>Data First</Text>
              <Text className='home-metric__label'>新增路线只改数据和素材</Text>
            </View>
          </View>
        </View>

        <View className='home-section'>
          <Text className='home-section__title'>当前可选路线</Text>
          <View className='home-grid'>
            {trips.map(trip => (
              <View className='trip-preview' key={trip.id} onClick={() => Taro.navigateTo({ url: `/pages/trip/index?id=${trip.id}` })}>
                <Image className='trip-preview__image' mode='aspectFill' src={trip.heroImage} />
                <View className='trip-preview__body'>
                  <Text className='trip-preview__city'>{trip.city}</Text>
                  <Text className='trip-preview__title'>{trip.heroTitle}</Text>
                  <Text className='trip-preview__desc'>{trip.heroSubtitle}</Text>
                  <View className='trip-preview__chips'>
                    {trip.heroTags.slice(0, 3).map(tag => (
                      <Text className='trip-preview__chip' key={tag}>
                        {tag}
                      </Text>
                    ))}
                  </View>
                  <View className='trip-preview__stats'>
                    {trip.stats.slice(0, 2).map(stat => (
                      <View className='trip-preview__stat' key={stat.label}>
                        <Text className='trip-preview__stat-value'>{stat.value}</Text>
                        <Text className='trip-preview__stat-label'>{stat.label}</Text>
                      </View>
                    ))}
                  </View>
                  <View className='trip-preview__action'>查看完整方案</View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className='home-section'>
          <Text className='home-section__title'>项目结构说明</Text>
          <View className='home-notes'>
            <View className='home-note'>
              <Text className='home-note__title'>数据驱动</Text>
              <Text className='home-note__desc'>
                行程、景点、预算、导航、来源都统一收在 `src/data/trips.ts`，页面只负责渲染。
              </Text>
            </View>
            <View className='home-note'>
              <Text className='home-note__title'>适配 GitHub Pages</Text>
              <Text className='home-note__desc'>
                H5 构建输出到 `docs`，并使用 `hash` 路由和相对资源路径，部署时不需要额外改服务端配置。
              </Text>
            </View>
            <View className='home-note'>
              <Text className='home-note__title'>保留旧稿</Text>
              <Text className='home-note__desc'>
                原来的宜昌纯静态页已经归档，新的数据版依旧完整保留宜昌行程内容。
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}
