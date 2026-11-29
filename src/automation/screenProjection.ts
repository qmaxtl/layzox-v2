// Map the live dashboard rectangle to the four inner corners of the photographed screen.
type Point = [number, number];
const screen: Point[] = [[.577,.438],[.855,.417],[.848,.773],[.558,.755]];
const ease = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t*t*(3-2*t);
};

export function positionScreen(stage: HTMLElement, panel: HTMLElement, progress: number) {
  const w = stage.clientWidth, h = stage.clientHeight;
  const pw = panel.offsetWidth, ph = panel.offsetHeight;
  if (!pw || !ph) return;
  const approach = ease(progress / .82);
  const unfold = ease((progress - .28) / .54);
  const cover = Math.max(w/1672,h/941);
  const scale = cover*(1 + .72*approach);
  const startX = (w-1672*cover)*.65;
  const startY = (h-941*cover)/2;
  const x = startX + (w/2-1672*.707*scale-startX)*approach;
  const y = startY + (h/2-941*.596*scale-startY)*approach;
  stage.style.setProperty("--photo-transform", `translate(${x}px,${y}px) scale(${scale})`);
  stage.style.setProperty("--scene-opacity", String(1-unfold));
  const left = (w-pw)/2, top = (h-ph)/2;
  const end: Point[] = [[left,top],[left+pw,top],[left+pw,top+ph],[left,top+ph]];
  const [a,b,c,d] = screen.map(([u,v],i) => {
    const sx=x+u*1672*scale, sy=y+v*941*scale;
    return [sx+(end[i][0]-sx)*unfold,sy+(end[i][1]-sy)*unfold];
  });
  const dx=b[0]-c[0], dy=b[1]-c[1], ex=d[0]-c[0], ey=d[1]-c[1];
  const fx=a[0]-b[0]+c[0]-d[0], fy=a[1]-b[1]+c[1]-d[1];
  const det=dx*ey-ex*dy;
  const g=(fx*ey-ex*fy)/det, k=(dx*fy-fx*dy)/det;
  panel.style.setProperty("--screen-transform", `matrix3d(${[
    (b[0]-a[0]+g*b[0])/pw,(b[1]-a[1]+g*b[1])/pw,0,g/pw,
    (d[0]-a[0]+k*d[0])/ph,(d[1]-a[1]+k*d[1])/ph,0,k/ph,
    0,0,1,0,a[0],a[1],0,1
  ].join(",")})`);
}
