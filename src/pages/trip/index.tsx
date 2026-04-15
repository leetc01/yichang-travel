import { Image, Text, View } from '@tarojs/components'
import Taro, { useDidShow, useRouter } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import { tripsById } from '../../data/trips'
import type { LinkItem } from '../../types/trip'
import './index.scss'

function openLink(link: LinkItem) {
  if (process.env.TARO_ENV === 'h5' && typeof window !== 'undefined') {
    window.open(link.url, '_blank', 'noopener,noreferrer')
  }
}

export default function TripPage() {
  const router = useRouter()
  const trip = tripsById[router.params.id || '']
  const [selectedRouteId, setSelectedRouteId] = useState('')

  useDidShow(() => {
    if (trip) {
      Taro.setNavigationBarTitle({
        title: `${trip.city}攻略`
      })
    }
  })

  useEffect(() => {
    setSelectedRouteId(trip?.routeVariants?.[0]?.id || '')
  }, [trip?.id])

  if (!trip) {
    return (
      <View className='trip-page'>
        <View className='trip-shell'>
          <View className='trip-empty'>
            <Text className='trip-empty__title'>没找到这份行程</Text>
            <Text className='trip-empty__text'>可能是链接失效，或者这份计划还没被加入数据源。</Text>
            <View className='trip-actions'>
              <View className='trip-button trip-button--primary' onClick={() => Taro.reLaunch({ url: '/pages/index/index' })}>
                返回首页
              </View>
            </View>
          </View>
        </View>
      </View>
    )
  }

  const activeRoute = trip.routeVariants?.find(route => route.id === selectedRouteId) || trip.routeVariants?.[0]
  const detailContent = activeRoute || trip

  return (
    <View className='trip-page'>
      <View className='trip-shell'>
        <View className='trip-back' onClick={() => Taro.reLaunch({ url: '/pages/index/index' })}>
          返回全部计划
        </View>

        <View className='trip-hero' style={{ backgroundImage: `linear-gradient(135deg, rgba(6, 21, 29, 0.48), rgba(6, 21, 29, 0.74)), url(${trip.heroImage})` }}>
          <View className='trip-hero__tags'>
            {trip.heroTags.map(tag => (
              <Text className='trip-chip trip-chip--hero' key={tag}>
                {tag}
              </Text>
            ))}
          </View>
          <Text className='trip-hero__title'>{trip.heroTitle}</Text>
          <Text className='trip-hero__subtitle'>{trip.heroSubtitle}</Text>

          <View className='trip-stats'>
            {trip.stats.map(stat => (
              <View className='trip-stat' key={stat.label}>
                <Text className='trip-stat__value'>{stat.value}</Text>
                <Text className='trip-stat__label'>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className='trip-panel trip-status'>
          <Text className='trip-panel__title'>{trip.statusTitle}</Text>
          <Text className='trip-panel__desc'>{trip.statusText}</Text>
          {trip.legacyArchivePath ? (
            <Text className='trip-panel__note'>旧版静态页已归档在：{trip.legacyArchivePath}</Text>
          ) : null}
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>路线总览</Text>
          <View className='trip-grid trip-grid--three'>
            {trip.routeCards.map(card => (
              <View className='trip-card' key={card.title}>
                <Text className='trip-card__title'>{card.title}</Text>
                <Text className='trip-card__desc'>{card.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>为什么这样排</Text>
          <View className='trip-grid trip-grid--three'>
            {trip.reasonCards.map(card => (
              <View className='trip-card' key={card.title}>
                <Text className='trip-card__title'>{card.title}</Text>
                <Text className='trip-card__desc'>{card.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {trip.routeVariants?.length ? (
          <View className='trip-panel'>
            <Text className='trip-section__title'>分线路选择</Text>
            <Text className='trip-section__subtitle'>两条线共用“武汉出发 + 天柱山登山”主轴，区别主要在下山后的晚饭落点、住宿片区和第二天收尾方式。</Text>
            <View className='trip-switcher'>
              {trip.routeVariants.map(route => {
                const isActive = route.id === activeRoute?.id
                return (
                  <View
                    className={`trip-switcher__tab ${isActive ? 'trip-switcher__tab--active' : ''}`}
                    key={route.id}
                    onClick={() => setSelectedRouteId(route.id)}
                  >
                    <Text className='trip-switcher__title'>{route.title}</Text>
                    <Text className='trip-switcher__desc'>{route.summary}</Text>
                    <View className='trip-chip-group'>
                      {route.chips.map(chip => (
                        <Text className='trip-chip' key={chip}>
                          {chip}
                        </Text>
                      ))}
                    </View>
                  </View>
                )
              })}
            </View>
          </View>
        ) : null}

        {activeRoute ? (
          <View className='trip-panel'>
            <Text className='trip-section__title'>{activeRoute.title}总览</Text>
            <Text className='trip-section__subtitle'>{activeRoute.summary}</Text>
            <View className='trip-grid trip-grid--three'>
              {activeRoute.routeCards.map(card => (
                <View className='trip-card' key={card.title}>
                  <Text className='trip-card__title'>{card.title}</Text>
                  <Text className='trip-card__desc'>{card.description}</Text>
                </View>
              ))}
            </View>
            <View className='trip-grid trip-grid--three'>
              {activeRoute.reasonCards.map(card => (
                <View className='trip-card' key={card.title}>
                  <Text className='trip-card__title'>{card.title}</Text>
                  <Text className='trip-card__desc'>{card.description}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {detailContent.days.map(day => (
          <View className='trip-panel' key={day.id}>
            <Text className='trip-section__title'>{day.title}</Text>
            <Text className='trip-section__subtitle'>{day.subtitle}</Text>
            <View className='trip-timeline'>
              {day.items.map(item => (
                <View className='trip-timeline__item' key={`${day.id}-${item.time}-${item.title}`}>
                  <View className='trip-timeline__time'>{item.time}</View>
                  <View className='trip-timeline__card'>
                    <Text className='trip-timeline__title'>{item.title}</Text>
                    <Text className='trip-timeline__desc'>{item.description}</Text>
                    {item.chips?.length ? (
                      <View className='trip-chip-group'>
                        {item.chips.map(chip => (
                          <Text className='trip-chip' key={chip}>
                            {chip}
                          </Text>
                        ))}
                      </View>
                    ) : null}
                    {item.actions?.length ? (
                      <View className='trip-actions'>
                        {item.actions.map(action => (
                          <View
                            className={`trip-button ${action.variant === 'secondary' ? 'trip-button--secondary' : 'trip-button--primary'}`}
                            key={action.label}
                            onClick={() => openLink(action)}
                          >
                            {action.label}
                          </View>
                        ))}
                      </View>
                    ) : null}
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}

        <View className='trip-panel'>
          <Text className='trip-section__title'>景点与点位详解</Text>
          <View className='trip-grid trip-grid--two'>
            {trip.spots.map(spot => (
              <View className='trip-spot' key={spot.name}>
                <Image className='trip-spot__image' mode='aspectFill' src={spot.image} />
                <View className='trip-spot__body'>
                  <Text className='trip-spot__title'>{spot.name}</Text>
                  <View className='trip-chip-group'>
                    {spot.tags.map(tag => (
                      <Text className='trip-chip' key={tag}>
                        {tag}
                      </Text>
                    ))}
                  </View>
                  <Text className='trip-spot__desc'>{spot.description}</Text>
                  <View className='trip-list'>
                    {spot.highlights.map(highlight => (
                      <Text className='trip-list__item' key={highlight}>
                        {highlight}
                      </Text>
                    ))}
                  </View>
                  {spot.actions?.length ? (
                    <View className='trip-actions'>
                      {spot.actions.map(action => (
                        <View
                          className={`trip-button ${action.variant === 'secondary' ? 'trip-button--secondary' : 'trip-button--primary'}`}
                          key={action.label}
                          onClick={() => openLink(action)}
                        >
                          {action.label}
                        </View>
                      ))}
                    </View>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>预算拆解</Text>
          <View className='trip-budget'>
            <View className='trip-budget__table'>
              <View className='trip-budget__row trip-budget__row--head'>
                <Text>项目</Text>
                <Text>参考单价 / 人</Text>
                <Text>说明</Text>
              </View>
              {detailContent.budget.items.map(item => (
                <View className='trip-budget__row' key={item.item}>
                  <Text>{item.item}</Text>
                  <Text>{item.cost}</Text>
                  <Text>{item.note}</Text>
                </View>
              ))}
            </View>

            <View className='trip-budget__card'>
              <Text className='trip-card__title'>{detailContent.budget.title}</Text>
              <Text className='trip-card__desc'>{detailContent.budget.description}</Text>
              <View className='trip-chip-group'>
                {detailContent.budget.chips.map(chip => (
                  <Text className='trip-chip' key={chip}>
                    {chip}
                  </Text>
                ))}
              </View>
              {detailContent.budget.alert ? <Text className='trip-budget__alert'>{detailContent.budget.alert}</Text> : null}
            </View>
          </View>
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>住宿与美食</Text>
          <View className='trip-grid trip-grid--two'>
            {detailContent.stayCards.map(card => (
              <View className='trip-card' key={card.title}>
                <Text className='trip-card__title'>{card.title}</Text>
                <Text className='trip-card__desc'>{card.description}</Text>
              </View>
            ))}
          </View>
          <View className='trip-grid trip-grid--two'>
            {detailContent.foodCards.map(card => (
              <View className='trip-card' key={card.title}>
                <Text className='trip-card__title'>{card.title}</Text>
                <Text className='trip-card__desc'>{card.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>高德导航快捷入口</Text>
          <View className='trip-grid trip-grid--two'>
            {detailContent.navCards.map(card => (
              <View className='trip-card' key={card.title}>
                <Text className='trip-card__title'>{card.title}</Text>
                <Text className='trip-card__desc'>{card.description}</Text>
                <View className='trip-actions'>
                  {card.actions.map(action => (
                    <View
                      className={`trip-button ${action.variant === 'secondary' ? 'trip-button--secondary' : 'trip-button--primary'}`}
                      key={action.label}
                      onClick={() => openLink(action)}
                    >
                      {action.label}
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>出发前清单</Text>
          <View className='trip-grid trip-grid--two'>
            {trip.notes.map(group => (
              <View className='trip-card' key={group.title}>
                <Text className='trip-card__title'>{group.title}</Text>
                <View className='trip-list'>
                  {group.items.map(item => (
                    <Text className='trip-list__item' key={item}>
                      {item}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className='trip-panel'>
          <Text className='trip-section__title'>参考与来源</Text>
          <View className='trip-grid trip-grid--two'>
            {trip.sources.map(group => (
              <View className='trip-card' key={group.title}>
                <Text className='trip-card__title'>{group.title}</Text>
                <View className='trip-list'>
                  {group.links.map(link => (
                    <Text className='trip-list__item trip-list__item--link' key={link.label} onClick={() => openLink({ label: link.label, url: link.url })}>
                      {link.label}
                    </Text>
                  ))}
                </View>
                {group.note ? <Text className='trip-card__note'>{group.note}</Text> : null}
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  )
}
