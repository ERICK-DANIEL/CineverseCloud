<catalogo>
{
  for $p in //pelicula
  let $calificacion := xs:decimal($p/calificacion_critica)
  let $anio := xs:integer($p/anio_estreno)
  where $calificacion > 7.5
  order by $anio descending, $calificacion descending
  return
    <pelicula>
      <_id>{ string($p/@id) }</_id>
      <titulo>{ string($p/titulo) }</titulo>
      <anio_estreno>{ $anio }</anio_estreno>
      <duracion_minutos>{ xs:integer($p/duracion_minutos) }</duracion_minutos>
      <calificacion_critica>{ $calificacion }</calificacion_critica>
      <distribuidora>{ string($p/@distribuidora) }</distribuidora>
      <sinopsis>{ string($p/sinopsis) }</sinopsis>
      <generos>
        {
          for $g in $p/generos/genero
          return <genero>{ string($g) }</genero>
        }
      </generos>
      <director>
        <id>{ string($p/director/@id) }</id>
        <nombre>{ string($p/director) }</nombre>
        {
          if ($p/director/@premio)
          then <premio>{ string($p/director/@premio) }</premio>
          else ()
        }
      </director>
      <reparto>
        {
          for $a in $p/reparto/actor
          return
            <actor>
              <id>{ string($a/@id) }</id>
              <nombre>{ string($a) }</nombre>
              <personaje>{ string($a/@personaje) }</personaje>
            </actor>
        }
      </reparto>
      <especificaciones_tecnicas>
        <resolucion>{ string($p/especificaciones_tecnicas/resolucion) }</resolucion>
        <codec_video>{ string($p/especificaciones_tecnicas/codec_video) }</codec_video>
        <pistas_audio>
          {
            for $t in $p/especificaciones_tecnicas/pistas_audio/pista
            return
              <pista>
                <idioma>{ string($t/@idioma) }</idioma>
                <formato>{ string($t/@formato) }</formato>
              </pista>
          }
        </pistas_audio>
        <subtitulos>
          {
            for $s in $p/especificaciones_tecnicas/subtitulos/subtitulo
            return <idioma>{ string($s/@idioma) }</idioma>
          }
        </subtitulos>
      </especificaciones_tecnicas>
    </pelicula>
}
</catalogo>
