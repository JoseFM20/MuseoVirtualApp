<!-- Museo Virtual - Copilot Custom Instructions -->

## Project Overview
This is **Museo Virtual** - a memory-optimized React Native Expo mobile application that displays artworks from Wikipedia with advanced image caching and optimization techniques.

## Key Optimizations Implemented
- LRU Image Cache (50MB max, 100 entries)
- Lazy loading with React.memo
- Virtual list rendering (FlatList)
- Debounced search (500ms)
- Async storage persistence
- Automatic image compression

## When Making Changes
1. **Performance First**: Always consider memory impact
2. **Use Existing Services**: Leverage `imageCache`, `imageOptimization`, `artworkAPI`
3. **Custom Hooks**: Add logic to hooks in `src/hooks/`
4. **Components**: Keep components simple and memoized
5. **Testing**: Test on lower-end devices if possible

## File Structure Quick Reference
- `src/services/` - API calls, caching logic
- `src/hooks/` - Custom React hooks
- `src/components/` - Reusable UI components
- `app/screens/` - Full screen implementations
- `app/(tabs)/` - Tab navigation structure

## Common Tasks

### Adding a New Feature
1. Create service in `src/services/` if data fetching needed
2. Create hook in `src/hooks/` if state management needed
3. Create component in `src/components/` for UI
4. Use in screens

### Improving Performance
1. Check `imageCacheManager.getCacheStats()` in Settings
2. Add memoization to components with `React.memo`
3. Optimize list rendering with FlatList options
4. Profile with React Native DevTools

### Modifying Cache System
- Main file: `src/services/imageCache.ts`
- LRU algorithm removes oldest entries when full
- Max size: 50MB, Max entries: 100
- Persists with AsyncStorage

## Development Commands
```bash
npm start          # Start dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm test           # Run tests
```

## Important Notes
- Wikipedia API rate limited to 15 results per search
- Image requests timeout after 10 seconds
- Search debounced to prevent excessive API calls
- All images cached for offline access
- Clear cache if experiencing memory issues

## Performance Targets
- App startup: < 3 seconds
- Search response: < 2 seconds  
- Image load: 200-500ms (cached)
- Memory usage: < 80MB typical

## Need to Debug?
1. Check console in Expo Go
2. Use React Native DevTools (press 'd' in terminal)
3. View cache stats in Settings tab
4. Check network tab for API issues
5. Review AsyncStorage for persistence issues

---
**Last Updated**: November 27, 2025
